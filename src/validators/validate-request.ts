import type { NextFunction, Request, Response } from 'express';
import type { ZodType } from 'zod';
import { AppError } from '../errors/app-error.ts';
import { formatZodError } from './format-zod-error.ts';

type RequestPart = 'body' | 'query' | 'params';

export function validateRequest<T extends ZodType>(part: RequestPart, schema: T) {
  return (req: Request, _res: Response, next: NextFunction): void => {
    const result = schema.safeParse(req[part]);

    if (!result.success) {
      next(
        new AppError(400, 'VALIDATION_ERROR', 'Requisição inválida', formatZodError(result.error)),
      );
      return;
    }

    if (part === 'body') {
      req.body = result.data;
      next();
      return;
    }

    Object.assign(req[part], result.data);
    next();
  };
}

export function validateBody<T extends ZodType>(schema: T) {
  return validateRequest('body', schema);
}

export function validateQuery<T extends ZodType>(schema: T) {
  return validateRequest('query', schema);
}

export function validateParams<T extends ZodType>(schema: T) {
  return validateRequest('params', schema);
}
