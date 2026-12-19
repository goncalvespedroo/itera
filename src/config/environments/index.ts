import type { EnvironmentDefaults, NodeEnv } from '../types.ts';
import { developmentDefaults } from './development.ts';
import { productionDefaults } from './production.ts';
import { testDefaults } from './test.ts';

const defaultsByEnvironment: Record<NodeEnv, EnvironmentDefaults> = {
  development: developmentDefaults,
  test: testDefaults,
  production: productionDefaults,
};

export function getEnvironmentDefaults(nodeEnv: NodeEnv): EnvironmentDefaults {
  return defaultsByEnvironment[nodeEnv];
}
