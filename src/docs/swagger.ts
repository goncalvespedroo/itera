import type { Express } from 'express';
import { serve, setup } from 'swagger-ui-express';
import type { createOpenApiDocument } from './openapi.ts';

type OpenApiDocument = ReturnType<typeof createOpenApiDocument>;

export function mountDocs(app: Express, document: OpenApiDocument): void {
  app.get('/docs.json', (_req, res) => {
    res.json(document);
  });

  app.use('/docs', serve, setup(document, { customSiteTitle: 'Itera API' }));
}
