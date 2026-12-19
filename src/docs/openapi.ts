import { OpenApiGeneratorV3, OpenAPIRegistry } from '@asteasolutions/zod-to-openapi';
import type { AppConfig } from '../config/types.ts';
import { exampleCreateBodySchema, exampleSchema } from '../validators/example.schema.ts';
import { healthDataSchema } from '../validators/health.schema.ts';
import { apiErrorSchema, apiSuccessSchema } from './schemas.ts';

export function createOpenApiDocument(config: AppConfig) {
  const registry = new OpenAPIRegistry();

  registry.registerPath({
    method: 'get',
    path: '/health',
    tags: ['Health'],
    summary: 'Verifica se a API está no ar',
    responses: {
      200: {
        description: 'API disponível',
        content: {
          'application/json': {
            schema: apiSuccessSchema(healthDataSchema),
          },
        },
      },
    },
  });

  registry.registerPath({
    method: 'post',
    path: `${config.apiPrefix}/examples`,
    tags: ['Examples'],
    summary: 'Cria um exemplo',
    description:
      'Endpoint de exemplo para demonstrar validação, controller e service. Os dados ficam apenas em memória.',
    request: {
      body: {
        required: true,
        content: {
          'application/json': {
            schema: exampleCreateBodySchema,
          },
        },
      },
    },
    responses: {
      201: {
        description: 'Exemplo criado',
        content: {
          'application/json': {
            schema: apiSuccessSchema(exampleSchema),
          },
        },
      },
      400: {
        description: 'Requisição inválida',
        content: {
          'application/json': {
            schema: apiErrorSchema,
          },
        },
      },
    },
  });

  return new OpenApiGeneratorV3(registry.definitions).generateDocument({
    openapi: '3.0.3',
    info: {
      title: 'Itera API',
      version: '0.1.0',
      description:
        'Estrutura inicial da API Itera, com validação de entrada, erros padronizados e documentação dos endpoints principais.',
    },
    servers: [{ url: `http://localhost:${config.port}` }],
    tags: [
      { name: 'Health', description: 'Disponibilidade da API' },
      { name: 'Examples', description: 'Fluxo de exemplo' },
    ],
  });
}
