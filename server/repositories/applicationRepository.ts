import fs from 'node:fs/promises';
import path from 'node:path';
import type { Application } from '../types';

export interface IApplicationRepository {
  getAll(): Promise<Application[]>;
  save(application: Application): Promise<Application>;
}

export class JsonApplicationRepository implements IApplicationRepository {
  private filePath: string;

  constructor(customPath?: string) {
    this.filePath = customPath || path.resolve(process.cwd(), 'data', 'applications.json');
  }

  private async ensureFileExists(): Promise<void> {
    const dir = path.dirname(this.filePath);
    await fs.mkdir(dir, { recursive: true });
    try {
      await fs.access(this.filePath);
    } catch {
      // File does not exist, initialize with empty array
      await fs.writeFile(this.filePath, JSON.stringify([], null, 2), 'utf-8');
    }
  }

  async getAll(): Promise<Application[]> {
    await this.ensureFileExists();
    try {
      const data = await fs.readFile(this.filePath, 'utf-8');
      const parsed = JSON.parse(data.trim() || '[]');
      return Array.isArray(parsed) ? parsed : [];
    } catch (err) {
      console.error('[ApplicationRepository] Error reading applications file:', err);
      return [];
    }
  }

  async save(application: Application): Promise<Application> {
    await this.ensureFileExists();
    const existing = await this.getAll();
    const updated = [...existing, application];
    
    // Write safely
    const tempPath = `${this.filePath}.tmp.${Date.now()}`;
    await fs.writeFile(tempPath, JSON.stringify(updated, null, 2), 'utf-8');
    await fs.rename(tempPath, this.filePath);

    return application;
  }
}

export const applicationRepository: IApplicationRepository = new JsonApplicationRepository();
