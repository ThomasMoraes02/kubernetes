import express, { Application } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import swaggerUi from 'swagger-ui-express';
import path from 'path';
import { Routes } from './presentation/routes/Routes';
import { LoggerMiddleware } from './presentation/middlewares/LoggerMiddleware';
import { ErrorMiddleware } from './presentation/middlewares/ErrorMiddleware';
import { swaggerDocument } from './presentation/swagger/swagger';
import { config } from './infrastructure/config/config';

export class App {
  public app: Application;

  constructor() {
    this.app = express();
    this.setupMiddlewares();
    this.setupRoutes();
    this.setupErrorHandling();
  }

  private setupMiddlewares(): void {
    this.app.use(cors());
    this.app.use(
      helmet({
        contentSecurityPolicy: false,
      }),
    );
    this.app.use(express.json());
    this.app.use(express.urlencoded({ extended: true }));
    this.app.use(LoggerMiddleware.log);
    this.app.use(express.static(path.join(__dirname, '../public')));
  }

  private setupRoutes(): void {
    if (config.features.enableSwagger) {
      this.app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));
    }

    this.app.use('/', Routes.setup());

    this.app.get('/', (_req, res) => {
      res.sendFile(path.join(__dirname, '../public', 'index.html'));
    });
  }

  private setupErrorHandling(): void {
    this.app.use(ErrorMiddleware.handle);
  }

  public getApp(): Application {
    return this.app;
  }
}
