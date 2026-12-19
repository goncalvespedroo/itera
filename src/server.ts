import { createApp } from './app.ts';
import { loadConfig } from './config/env.ts';
import { log } from './logger.ts';

function boot(): void {
  const config = loadConfig();
  const app = createApp(config);
  const server = app.listen(config.port, config.host, () => {
    log(config, 'info', `API ouvindo em http://${config.host}:${config.port}`);
    log(config, 'info', `Documentação em http://localhost:${config.port}/docs`);
  });

  server.on('error', (error: NodeJS.ErrnoException) => {
    if (error.code === 'EADDRINUSE') {
      console.error(`A porta ${config.port} já está em uso.`);
    } else {
      console.error(error.message);
    }
    process.exit(1);
  });

  const shutdown = (signal: string): void => {
    log(config, 'info', `Encerrando (${signal})`);
    server.close(() => {
      process.exit(0);
    });
  };

  process.on('SIGINT', () => {
    shutdown('SIGINT');
  });
  process.on('SIGTERM', () => {
    shutdown('SIGTERM');
  });
}

try {
  boot();
} catch (error) {
  console.error(error instanceof Error ? error.message : 'Falha ao iniciar a API');
  process.exit(1);
}
