import type { ErrorRequestHandler } from 'express';
import type { AppConfig } from '../config/types.ts';
import { AppError } from '../errors/app-error.ts';
import { sendError } from '../http/api-response.ts';

function isMalformedJson(error: unknown): error is SyntaxError {
  return (
    error instanceof SyntaxError &&
    'status' in error &&
    error.status === 400 &&
    'type' in error &&
    error.type === 'entity.parse.failed'
  );
}

export function createErrorHandler(config: AppConfig): ErrorRequestHandler {
  return (error, _req, res, _next) => {
    if (isMalformedJson(error)) {
      sendError(res, 400, 'INVALID_JSON', 'JSON inválido');
      return;
    }

    if (error instanceof AppError) {
      sendError(res, error.statusCode, error.code, error.message, error.details);
      return;
    }

    console.error(error);

    if (config.nodeEnv === 'production') {
      sendError(res, 500, 'INTERNAL_ERROR', 'Erro interno do servidor');
      return;
    }

    const details =
      error instanceof Error
        ? { name: error.name, message: error.message, stack: error.stack }
        : { message: 'Erro desconhecido' };

    sendError(res, 500, 'INTERNAL_ERROR', 'Erro interno do servidor', details);
  };
}
