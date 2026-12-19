import type { EnvironmentDefaults } from '../types.ts';

export const developmentDefaults: EnvironmentDefaults = {
  port: 3000,
  host: '0.0.0.0',
  logLevel: 'debug',
  apiPrefix: '/api/v1',
  corsOrigin: '*',
  bodyLimit: '1mb',
};
