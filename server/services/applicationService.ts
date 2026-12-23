import { randomUUID } from 'node:crypto';
import type { Application, ApplicationInput } from '../types';
import { applicationRepository, type IApplicationRepository } from '../repositories/applicationRepository';
import { ALLOWED_TEAMS } from '../../src/data/clubInfo';

export interface ValidationResult {
  isValid: boolean;
  errors: Record<string, string>;
  sanitized?: ApplicationInput;
}

export class ApplicationService {
  private repository: IApplicationRepository;

  constructor(repository: IApplicationRepository = applicationRepository) {
    this.repository = repository;
  }

  public validate(input: unknown): ValidationResult {
    const errors: Record<string, string> = {};

    if (!input || typeof input !== 'object') {
      return {
        isValid: false,
        errors: { _general: 'Invalid request payload. Expected a JSON object.' }
      };
    }

    const { name, email, phone, team } = input as Record<string, unknown>;

    // 1. Full Name Validation
    if (typeof name !== 'string' || !name.trim()) {
      errors.name = 'Full name is required.';
    } else if (name.trim().length < 2) {
      errors.name = 'Full name must be at least 2 characters.';
    } else if (name.trim().length > 100) {
      errors.name = 'Full name cannot exceed 100 characters.';
    }

    // 2. Institutional Email Validation (VIT Bhopal)
    const emailRegex = /^[a-zA-Z0-9._%+-]+@vitbhopal\.ac\.in$/i;
    if (typeof email !== 'string' || !email.trim()) {
      errors.email = 'VIT Bhopal email is required.';
    } else if (!emailRegex.test(email.trim())) {
      errors.email = 'Please provide a valid VIT Bhopal institutional email (@vitbhopal.ac.in).';
    }

    // 3. Indian Phone Number Validation
    const rawPhone = typeof phone === 'string' ? phone.trim() : '';
    const phoneClean = rawPhone.replace(/[\s-]/g, '');
    const indianPhoneRegex = /^(?:\+91|0)?[6-9]\d{9}$/;

    if (!rawPhone) {
      errors.phone = 'Phone number is required.';
    } else if (!indianPhoneRegex.test(phoneClean)) {
      errors.phone = 'Please provide a valid 10-digit Indian phone number (e.g., +91 9876543210 or 9876543210).';
    }

    // 4. Team Dropdown Validation against EXACT list
    if (typeof team !== 'string' || !team.trim()) {
      errors.team = 'Please select a team.';
    } else if (!ALLOWED_TEAMS.includes(team.trim() as (typeof ALLOWED_TEAMS)[number])) {
      errors.team = `Invalid team. Must be one of: ${ALLOWED_TEAMS.join(', ')}`;
    }

    if (Object.keys(errors).length > 0) {
      return { isValid: false, errors };
    }

    return {
      isValid: true,
      errors: {},
      sanitized: {
        name: (name as string).trim().replace(/[<>]/g, ''),
        email: (email as string).trim().toLowerCase(),
        phone: rawPhone,
        team: (team as string).trim()
      }
    };
  }

  public async submitApplication(input: unknown): Promise<Application> {
    const validation = this.validate(input);
    if (!validation.isValid || !validation.sanitized) {
      const error = new Error('Validation failed');
      (error as unknown as { validationErrors: Record<string, string> }).validationErrors = validation.errors;
      throw error;
    }

    const application: Application = {
      id: `app_${randomUUID().replace(/-/g, '').slice(0, 12)}`,
      name: validation.sanitized.name,
      email: validation.sanitized.email,
      phone: validation.sanitized.phone,
      team: validation.sanitized.team,
      submittedAt: new Date().toISOString()
    };

    return await this.repository.save(application);
  }

  public async getAllApplications(): Promise<Application[]> {
    return await this.repository.getAll();
  }
}

export const applicationService = new ApplicationService();
