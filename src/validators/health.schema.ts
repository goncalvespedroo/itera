import { z } from 'zod';
import { nodeEnvValues } from '../config/types.ts';

export const healthDataSchema = z
  .object({
    status: z.literal('ok'),
    environment: z.enum(nodeEnvValues),
    uptimeSeconds: z.number().int().nonnegative(),
  })
  .meta({
    id: 'HealthData',
    description: 'Estado atual do processo',
    example: {
      status: 'ok',
      environment: 'development',
      uptimeSeconds: 12,
    },
  });
