import { Router, type Express } from 'express';
import type { AppConfig } from '../config/types.ts';
import { createHealthController } from '../controllers/health.controller.ts';
import { createExampleRouter } from './example.routes.ts';

export function registerRoutes(app: Express, config: AppConfig): void {
  app.get('/health', createHealthController(config));

  const api = Router();
  api.use('/examples', createExampleRouter());
  app.use(config.apiPrefix, api);
}
