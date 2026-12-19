export const nodeEnvValues = ['development', 'test', 'production'] as const;
export type NodeEnv = (typeof nodeEnvValues)[number];

export const logLevels = ['debug', 'info', 'warn', 'error'] as const;
export type LogLevel = (typeof logLevels)[number];

export interface EnvironmentDefaults {
  port: number;
  host: string;
  logLevel: LogLevel;
  apiPrefix: string;
  corsOrigin: string;
  bodyLimit: string;
}

export interface AppConfig extends EnvironmentDefaults {
  nodeEnv: NodeEnv;
}
