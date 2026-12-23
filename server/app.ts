import express, { type Request, type Response, type NextFunction } from 'express';
import dotenv from 'dotenv';
import { applicationService } from './services/applicationService';
import { chatService } from './services/chatService';
import type { ApiResponse } from './types';

// Load environment variables from .env
dotenv.config();

export const app = express();

// Middleware: parse incoming JSON
app.use(express.json({ limit: '1mb' }));

// Health Check
app.get('/api/health', (_req: Request, res: Response) => {
  res.status(200).json({ status: 'ok', service: 'gsoc-club-api', timestamp: new Date().toISOString() });
});

// Submit Application
app.post('/api/applications', async (req: Request, res: Response) => {
  try {
    const newApplication = await applicationService.submitApplication(req.body);
    const response: ApiResponse<{ id: string; name: string; team: string; submittedAt: string }> = {
      success: true,
      message: 'Application received successfully. We will review your application and get back to you.',
      data: {
        id: newApplication.id,
        name: newApplication.name,
        team: newApplication.team,
        submittedAt: newApplication.submittedAt
      }
    };
    res.status(201).json(response);
  } catch (err: unknown) {
    const errorObj = err as { validationErrors?: Record<string, string>; message?: string };
    if (errorObj.validationErrors) {
      const response: ApiResponse = {
        success: false,
        message: 'Validation failed. Please correct the fields and resubmit.',
        errors: errorObj.validationErrors
      };
      res.status(400).json(response);
      return;
    }

    console.error('[API /api/applications] Unexpected error:', err);
    res.status(500).json({
      success: false,
      message: 'An unexpected server error occurred while processing your application. Please try again later.'
    });
  }
});

// List Applications (for verification/admin)
app.get('/api/applications', async (_req: Request, res: Response) => {
  try {
    const applications = await applicationService.getAllApplications();
    res.status(200).json({
      success: true,
      data: applications
    });
  } catch (err) {
    console.error('[API /api/applications GET] Error fetching applications:', err);
    res.status(500).json({
      success: false,
      message: 'Failed to retrieve applications.'
    });
  }
});

// Chatbot Endpoint
app.post('/api/chat', async (req: Request, res: Response) => {
  try {
    const { message, history } = req.body || {};
    if (typeof message !== 'string' || !message.trim()) {
      res.status(400).json({
        success: false,
        message: 'A message query is required.'
      });
      return;
    }

    const chatResponse = await chatService.answerQuestion(message, Array.isArray(history) ? history : []);
    res.status(200).json({
      success: true,
      data: chatResponse
    });
  } catch (err) {
    console.error('[API /api/chat] Error processing question:', err);
    res.status(500).json({
      success: false,
      message: 'Failed to generate response. Please try again.'
    });
  }
});

// Safe 404 handler for API routes
app.use('/api', (_req: Request, res: Response) => {
  res.status(404).json({
    success: false,
    message: 'API endpoint not found.'
  });
});

// Global safe error handler - prevents leaking filesystem paths or environment secrets
app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
  console.error('[API Global Error Handler]:', err);
  res.status(500).json({
    success: false,
    message: 'Internal server error occurred.'
  });
});

export default app;
