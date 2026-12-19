import type { EnvironmentDefaults } from '../types.ts';

export const testDefaults: EnvironmentDefaults = {
  port: 3001,
  host: '127.0.0.1',
  logLevel: 'error',
  apiPrefix: '/api/v1',
  corsOrigin: '*',
  bodyLimit: '1mb',
};
