import type { AppConfig, LogLevel } from './config/types.ts';

const rank: Record<LogLevel, number> = {
  debug: 10,
  info: 20,
  warn: 30,
  error: 40,
};

export function log(config: AppConfig, level: LogLevel, message: string): void {
  if (rank[level] < rank[config.logLevel]) {
    return;
  }

  const line = `[${level}] ${message}`;

  if (level === 'error') {
    console.error(line);
    return;
  }

  if (level === 'warn') {
    console.warn(line);
    return;
  }

  console.log(line);
}
