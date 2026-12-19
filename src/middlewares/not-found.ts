import type { Request, Response } from 'express';
import { sendError } from '../http/api-response.ts';

export function notFoundHandler(req: Request, res: Response): void {
  sendError(res, 404, 'NOT_FOUND', `Recurso não encontrado: ${req.method} ${req.originalUrl}`);
}
