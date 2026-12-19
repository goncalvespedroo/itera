import type { ZodError } from 'zod';

export interface FieldError {
  path: string;
  message: string;
}

export function formatZodError(error: ZodError): FieldError[] {
  return error.issues.map((issue) => ({
    path: issue.path.length > 0 ? issue.path.map(String).join('.') : '(raiz)',
    message: issue.message,
  }));
}
