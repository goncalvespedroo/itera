import type { Request, Response } from 'express';
import { sendSuccess } from '../http/api-response.ts';
import { createExample } from '../services/example.service.ts';
import { exampleCreateBodySchema } from '../validators/example.schema.ts';

export function createExampleController(req: Request, res: Response): void {
  const input = exampleCreateBodySchema.parse(req.body);
  sendSuccess(res, createExample(input), 201);
}
