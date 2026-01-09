export const swaggerDocument = {
  openapi: '3.0.0',
  info: {
    title: 'K8s Example App API',
    version: '1.0.0',
    description: 'API de exemplo para demonstração de Kubernetes com TypeScript e Clean Architecture',
    contact: {
      name: 'Carlos Ferreira',
    },
  },
  servers: [
    {
      url: 'http://localhost:3000',
      description: 'Development server',
    },
  ],
  tags: [
    {
      name: 'Health',
      description: 'Endpoints de health checks e probes do Kubernetes',
    },
    {
      name: 'Info',
      description: 'Endpoints de informações da aplicação',
    },
  ],
  paths: {
    '/health': {
      get: {
        tags: ['Health'],
        summary: 'Health check completo da aplicação',
        description: 'Retorna o status de saúde da aplicação com verificações detalhadas',
        responses: {
          '200': {
            description: 'Aplicação saudável',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: {
                      type: 'string',
                      example: 'healthy',
                    },
                    checks: {
                      type: 'array',
                      items: {
                        type: 'object',
                        properties: {
                          name: { type: 'string' },
                          status: { type: 'string' },
                          message: { type: 'string' },
                        },
                      },
                    },
                    timestamp: {
                      type: 'string',
                      format: 'date-time',
                    },
                  },
                },
              },
            },
          },
          '503': {
            description: 'Aplicação não saudável',
          },
        },
      },
    },
    '/healthz': {
      get: {
        tags: ['Health'],
        summary: 'Liveness Probe',
        description: 'Verifica se a aplicação está viva (usado pelo Kubernetes)',
        responses: {
          '200': {
            description: 'Aplicação está viva',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: {
                      type: 'string',
                      example: 'ok',
                    },
                    timestamp: {
                      type: 'string',
                      format: 'date-time',
                    },
                    uptime: {
                      type: 'number',
                      description: 'Tempo de atividade em milissegundos',
                    },
                  },
                },
              },
            },
          },
          '500': {
            description: 'Aplicação não está respondendo',
          },
        },
      },
    },
    '/readyz': {
      get: {
        tags: ['Health'],
        summary: 'Readiness Probe',
        description: 'Verifica se a aplicação está pronta para receber tráfego (usado pelo Kubernetes)',
        responses: {
          '200': {
            description: 'Aplicação pronta para receber tráfego',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: {
                      type: 'string',
                      example: 'ok',
                    },
                    timestamp: {
                      type: 'string',
                      format: 'date-time',
                    },
                    uptime: {
                      type: 'number',
                    },
                  },
                },
              },
            },
          },
          '503': {
            description: 'Aplicação não está pronta',
          },
        },
      },
    },
    '/api/info': {
      get: {
        tags: ['Info'],
        summary: 'Informações da aplicação',
        description: 'Retorna informações da aplicação e variáveis de ambiente',
        responses: {
          '200': {
            description: 'Informações recuperadas com sucesso',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    name: {
                      type: 'string',
                      example: 'K8s Example App',
                    },
                    version: {
                      type: 'string',
                      example: '1.0.0',
                    },
                    environment: {
                      type: 'string',
                      example: 'development',
                    },
                    message: {
                      type: 'string',
                      example: 'Welcome to Kubernetes World!',
                    },
                    author: {
                      type: 'string',
                      example: 'Carlos Ferreira',
                    },
                    clusterName: {
                      type: 'string',
                      example: 'my-k8s-cluster',
                    },
                    namespace: {
                      type: 'string',
                      example: 'default',
                    },
                    uptime: {
                      type: 'number',
                      description: 'Tempo de atividade em milissegundos',
                    },
                    timestamp: {
                      type: 'string',
                      format: 'date-time',
                    },
                  },
                },
              },
            },
          },
        },
      },
    },
    '/api/env': {
      get: {
        tags: ['Info'],
        summary: 'Variáveis de ambiente',
        description: 'Retorna as variáveis de ambiente configuradas na aplicação',
        responses: {
          '200': {
            description: 'Variáveis de ambiente recuperadas',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/paths/~1api~1info/get/responses/200/content/application~1json/schema',
                },
              },
            },
          },
        },
      },
    },
  },
};
