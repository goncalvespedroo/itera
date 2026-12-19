import { z } from 'zod';

export const exampleCreateBodySchema = z
  .object({
    name: z
      .string({ error: 'Nome é obrigatório' })
      .trim()
      .min(2, { error: 'Nome deve ter pelo menos 2 caracteres' })
      .max(80, { error: 'Nome deve ter no máximo 80 caracteres' }),
    email: z.email({ error: 'E-mail inválido' }).optional(),
  })
  .meta({
    id: 'ExampleCreateRequest',
    description: 'Dados para criar um exemplo',
    example: {
      name: 'Ada Lovelace',
      email: 'ada@example.com',
    },
  });

export const exampleSchema = z
  .object({
    id: z.uuid(),
    name: z.string(),
    email: z.email().nullable(),
    createdAt: z.iso.datetime(),
  })
  .meta({
    id: 'Example',
    description: 'Exemplo criado pela API',
    example: {
      id: '3f1c2c4e-8b0a-4d3e-9f1a-2b6c7d8e9f01',
      name: 'Ada Lovelace',
      email: 'ada@example.com',
      createdAt: '2026-01-01T12:00:00.000Z',
    },
  });

export type ExampleCreateInput = z.infer<typeof exampleCreateBodySchema>;
export type Example = z.infer<typeof exampleSchema>;
