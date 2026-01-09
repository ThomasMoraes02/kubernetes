import dotenv from 'dotenv';

dotenv.config();

export interface Config {
  app: {
    name: string;
    version: string;
    environment: string;
    port: number;
    message: string;
    author: string;
  };
  kubernetes: {
    clusterName: string;
    namespace: string;
  };
  features: {
    enableSwagger: boolean;
    enableMetrics: boolean;
  };
}

export const config: Config = {
  app: {
    name: process.env.APP_NAME || 'K8s Example App',
    version: process.env.APP_VERSION || '1.0.0',
    environment: process.env.NODE_ENV || 'development',
    port: parseInt(process.env.PORT || '3000', 10),
    message: process.env.APP_MESSAGE || 'Welcome to Kubernetes!',
    author: process.env.APP_AUTHOR || 'Carlos Ferreira',
  },
  kubernetes: {
    clusterName: process.env.CLUSTER_NAME || 'local-cluster',
    namespace: process.env.NAMESPACE || 'default',
  },
  features: {
    enableSwagger: process.env.ENABLE_SWAGGER === 'true',
    enableMetrics: process.env.ENABLE_METRICS === 'true',
  },
};
