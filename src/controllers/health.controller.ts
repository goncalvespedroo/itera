import type { Request, Response } from 'express';
import type { AppConfig } from '../config/types.ts';
import { sendSuccess } from '../http/api-response.ts';

export function createHealthController(config: AppConfig) {
  return (_req: Request, res: Response): void => {
    sendSuccess(res, {
      status: 'ok' as const,
      environment: config.nodeEnv,
      uptimeSeconds: Math.floor(process.uptime()),
    });
  };
}
