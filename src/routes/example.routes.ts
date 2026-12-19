import { Router } from 'express';
import { createExampleController } from '../controllers/example.controller.ts';
import { exampleCreateBodySchema } from '../validators/example.schema.ts';
import { validateBody } from '../validators/validate-request.ts';

export function createExampleRouter(): Router {
  const router = Router();

  router.post('/', validateBody(exampleCreateBodySchema), createExampleController);

  return router;
}
