import type { EnvironmentDefaults } from '../types.ts';

export const productionDefaults: EnvironmentDefaults = {
  port: 3000,
  host: '0.0.0.0',
  logLevel: 'info',
  apiPrefix: '/api/v1',
  corsOrigin: '*',
  bodyLimit: '1mb',
};
