import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { parse } from 'dotenv';
import { z } from 'zod';
import { getEnvironmentDefaults } from './environments/index.ts';
import { logLevels, nodeEnvValues, type AppConfig, type NodeEnv } from './types.ts';

const envSchema = z.object({
  NODE_ENV: z
    .enum(nodeEnvValues, {
      error: 'NODE_ENV deve ser development, test ou production',
    })
    .default('development'),
  PORT: z.coerce
    .number({ error: 'PORT deve ser um número inteiro positivo' })
    .int()
    .positive()
    .optional(),
  HOST: z.string().min(1, { error: 'HOST não pode ser vazio' }).optional(),
  LOG_LEVEL: z
    .enum(logLevels, { error: 'LOG_LEVEL deve ser debug, info, warn ou error' })
    .optional(),
  API_PREFIX: z
    .string()
    .regex(/^\/(?:[A-Za-z0-9._~-]+(?:\/[A-Za-z0-9._~-]+)*)?$/, {
      error: 'API_PREFIX deve começar com / e não terminar com /',
    })
    .optional(),
  CORS_ORIGIN: z.string().min(1, { error: 'CORS_ORIGIN não pode ser vazio' }).optional(),
  BODY_LIMIT: z.string().min(1, { error: 'BODY_LIMIT não pode ser vazio' }).optional(),
});

export class ConfigError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'ConfigError';
  }
}

function isNodeEnv(value: string | undefined): value is NodeEnv {
  return nodeEnvValues.some((nodeEnv) => nodeEnv === value);
}

function readEnvFile(filePath: string): Record<string, string> {
  if (!existsSync(filePath)) {
    return {};
  }

  return parse(readFileSync(filePath));
}

function applyEnvFile(filePath: string, protectedKeys: ReadonlySet<string>): void {
  const parsed = readEnvFile(filePath);

  for (const [key, value] of Object.entries(parsed)) {
    if (!protectedKeys.has(key)) {
      process.env[key] = value;
    }
  }
}

function loadEnvFiles(): void {
  const preexistingKeys = new Set(Object.keys(process.env));
  const basePath = path.resolve(process.cwd(), '.env');
  const baseFile = readEnvFile(basePath);
  const requestedEnv = process.env.NODE_ENV ?? baseFile.NODE_ENV;

  if (isNodeEnv(requestedEnv)) {
    applyEnvFile(path.resolve(process.cwd(), `.env.${requestedEnv}`), preexistingKeys);
  }

  applyEnvFile(basePath, preexistingKeys);
}

function formatEnvError(error: z.ZodError): string {
  const details = error.issues
    .map((issue) => `- ${issue.path.join('.') || '(raiz)'}: ${issue.message}`)
    .join('\n');

  return `Variáveis de ambiente inválidas:\n${details}`;
}

export function loadConfig(): AppConfig {
  loadEnvFiles();

  const parsed = envSchema.safeParse(process.env);
  if (!parsed.success) {
    throw new ConfigError(formatEnvError(parsed.error));
  }

  const defaults = getEnvironmentDefaults(parsed.data.NODE_ENV);

  return {
    nodeEnv: parsed.data.NODE_ENV,
    port: parsed.data.PORT ?? defaults.port,
    host: parsed.data.HOST ?? defaults.host,
    logLevel: parsed.data.LOG_LEVEL ?? defaults.logLevel,
    apiPrefix: parsed.data.API_PREFIX ?? defaults.apiPrefix,
    corsOrigin: parsed.data.CORS_ORIGIN ?? defaults.corsOrigin,
    bodyLimit: parsed.data.BODY_LIMIT ?? defaults.bodyLimit,
  };
}
