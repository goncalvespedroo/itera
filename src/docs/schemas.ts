import { z } from 'zod';

export function apiSuccessSchema<T extends z.ZodType>(data: T) {
  return z.object({
    success: z.literal(true),
    data,
  });
}

export const apiErrorSchema = z
  .object({
    success: z.literal(false),
    error: z.object({
      code: z.string(),
      message: z.string(),
      details: z.unknown().optional(),
    }),
  })
  .meta({
    id: 'ApiError',
    description: 'Erro padronizado da API',
    example: {
      success: false,
      error: {
        code: 'VALIDATION_ERROR',
        message: 'Requisição inválida',
        details: [{ path: 'name', message: 'Nome é obrigatório' }],
      },
    },
  });
