import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import type { AppConfig } from './config/types.ts';
import { createOpenApiDocument } from './docs/openapi.ts';
import { mountDocs } from './docs/swagger.ts';
import { createErrorHandler } from './middlewares/error-handler.ts';
import { notFoundHandler } from './middlewares/not-found.ts';
import { registerRoutes } from './routes/index.ts';

export function createApp(config: AppConfig): express.Express {
  const app = express();

  app.disable('x-powered-by');
  app.use(
    helmet({
      contentSecurityPolicy: false,
      strictTransportSecurity: config.nodeEnv === 'production',
    }),
  );
  app.use(cors({ origin: config.corsOrigin }));
  app.use(express.json({ limit: config.bodyLimit }));

  registerRoutes(app, config);
  mountDocs(app, createOpenApiDocument(config));

  app.use(notFoundHandler);
  app.use(createErrorHandler(config));

  return app;
}
