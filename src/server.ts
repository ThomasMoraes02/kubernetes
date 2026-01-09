import { App } from './app';
import { config } from './infrastructure/config/config';
import { Logger } from './infrastructure/logging/Logger';

const app = new App().getApp();

const server = app.listen(config.app.port, () => {
  Logger.info(`🚀 Server started on port ${config.app.port}`);
  Logger.info(`📝 Environment: ${config.app.environment}`);
  Logger.info(`🏷️  App Name: ${config.app.name}`);
  Logger.info(`📦 Version: ${config.app.version}`);
  
  if (config.features.enableSwagger) {
    Logger.info(`📚 Swagger docs available at http://localhost:${config.app.port}/api-docs`);
  }
  
  Logger.info(`🌐 Application running at http://localhost:${config.app.port}`);
});

process.on('SIGTERM', () => {
  Logger.info('SIGTERM signal received: closing HTTP server');
  server.close(() => {
    Logger.info('HTTP server closed');
  });
});

process.on('SIGINT', () => {
  Logger.info('SIGINT signal received: closing HTTP server');
  server.close(() => {
    Logger.info('HTTP server closed');
    process.exit(0);
  });
});
