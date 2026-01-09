# K8s Example App

[![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue.svg)](https://www.typescriptlang.org/)
[![Node](https://img.shields.io/badge/Node-20-green.svg)](https://nodejs.org/)
[![Docker](https://img.shields.io/badge/Docker-Ready-blue.svg)](https://www.docker.com/)
[![License](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

> Aplicação TypeScript de exemplo para demonstração de Kubernetes com Clean Architecture

Esta é uma aplicação completa desenvolvida com TypeScript seguindo os princípios de Clean Architecture e Clean Code, ideal para demonstrações e cursos sobre Kubernetes.

## 🚀 Características

- ✅ **Clean Architecture** - Separação clara de responsabilidades em camadas
- ✅ **TypeScript** - Type-safety e melhor experiência de desenvolvimento
- ✅ **Kubernetes Probes** - Health, Liveness e Readiness endpoints
- ✅ **Swagger Documentation** - Documentação interativa da API
- ✅ **Docker Ready** - Dockerfile otimizado com multi-stage build
- ✅ **Environment Variables** - Configuração através de variáveis de ambiente
- ✅ **Logging** - Sistema de logs estruturado com Winston
- ✅ **Landing Page** - Interface visual bonita com informações da aplicação

## 📋 Pré-requisitos

- Node.js 20 ou superior
- Docker (opcional)
- npm ou yarn

## 🏗️ Estrutura do Projeto

```
k8s-app/
├── src/
│   ├── domain/              # Camada de Domínio
│   │   ├── entities/        # Entidades de negócio
│   │   └── repositories/    # Interfaces de repositórios
│   ├── application/         # Camada de Aplicação
│   │   └── use-cases/       # Casos de uso
│   ├── infrastructure/      # Camada de Infraestrutura
│   │   ├── config/          # Configurações
│   │   ├── logging/         # Sistema de logs
│   │   └── repositories/    # Implementações dos repositórios
│   ├── presentation/        # Camada de Apresentação
│   │   ├── controllers/     # Controladores HTTP
│   │   ├── middlewares/     # Middlewares Express
│   │   ├── routes/          # Definição de rotas
│   │   └── swagger/         # Documentação Swagger
│   ├── app.ts              # Configuração do Express
│   └── server.ts           # Entry point da aplicação
├── public/                  # Arquivos estáticos
│   └── index.html          # Landing page
├── scripts/                 # Scripts auxiliares
├── docs/                    # Documentação
└── Dockerfile              # Configuração Docker
```

## 🔧 Instalação

1. Clone o repositório:
```bash
git clone <repository-url>
cd k8s-app
```

2. Instale as dependências:
```bash
npm install
```

3. Configure as variáveis de ambiente:
```bash
cp .env.example .env
```

4. Edite o arquivo `.env` com suas configurações.

## 🚀 Executando a Aplicação

### Modo Desenvolvimento

```bash
npm run dev
```

A aplicação estará disponível em `http://localhost:3000`

### Modo Produção

```bash
# Build
npm run build

# Start
npm start
```

### Com Docker

```bash
# Build da imagem
./scripts/docker-build.sh

# Ou usando npm
npm run docker:build

# Executar container
./scripts/docker-run.sh

# Ou usando npm
npm run docker:run
```

## 🌐 Endpoints Disponíveis

### Home
- `GET /` - Landing page da aplicação

### API Endpoints
- `GET /api/info` - Informações da aplicação e variáveis de ambiente
- `GET /api/env` - Alias para /api/info

### Kubernetes Probes
- `GET /health` - Health check completo com verificações detalhadas
- `GET /healthz` - Liveness probe (verifica se a aplicação está viva)
- `GET /readyz` - Readiness probe (verifica se está pronta para receber tráfego)

### Documentação
- `GET /api-docs` - Documentação Swagger interativa

## 🧪 Testando os Endpoints

Use o script de teste fornecido:

```bash
./scripts/test-probes.sh
```

Ou teste manualmente:

```bash
# Health check
curl http://localhost:3000/health

# Liveness
curl http://localhost:3000/healthz

# Readiness
curl http://localhost:3000/readyz

# Info
curl http://localhost:3000/api/info
```

## 🔐 Variáveis de Ambiente

| Variável | Descrição | Padrão |
|----------|-----------|---------|
| `APP_NAME` | Nome da aplicação | K8s Example App |
| `APP_VERSION` | Versão da aplicação | 1.0.0 |
| `NODE_ENV` | Ambiente de execução | development |
| `PORT` | Porta do servidor | 3000 |
| `APP_MESSAGE` | Mensagem customizada | Welcome to Kubernetes World! |
| `APP_AUTHOR` | Autor da aplicação | Carlos Ferreira |
| `CLUSTER_NAME` | Nome do cluster K8s | my-k8s-cluster |
| `NAMESPACE` | Namespace do K8s | default |
| `ENABLE_SWAGGER` | Habilita Swagger | true |
| `ENABLE_METRICS` | Habilita métricas | true |

## 🐳 Docker

### Build da Imagem

```bash
docker build -t k8s-app:latest .
```

### Executar Container

```bash
docker run -p 3000:3000 --env-file .env k8s-app:latest
```

### Personalizando

```bash
# Com variáveis customizadas
docker run -p 3000:3000 \
  -e APP_NAME="My App" \
  -e APP_MESSAGE="Hello K8s!" \
  k8s-app:latest
```

## ☸️ Deploy no Kubernetes

Veja a documentação completa em [docs/kubernetes.md](docs/kubernetes.md)

### Quick Start

```bash
# Exemplo básico de deployment
kubectl create deployment k8s-app --image=k8s-app:latest
kubectl expose deployment k8s-app --port=3000 --target-port=3000
```

## 📚 Documentação Adicional

- [Arquitetura](docs/architecture.md) - Detalhes sobre a arquitetura
- [Kubernetes](docs/kubernetes.md) - Guia completo de deployment no K8s
- [API](docs/api.md) - Documentação detalhada da API

## 🛠️ Scripts Disponíveis

| Script | Descrição |
|--------|-----------|
| `npm run dev` | Inicia em modo desenvolvimento |
| `npm run build` | Compila TypeScript |
| `npm start` | Inicia aplicação compilada |
| `npm run lint` | Verifica código com ESLint |
| `npm run format` | Formata código com Prettier |
| `./scripts/build.sh` | Build script |
| `./scripts/docker-build.sh` | Build Docker image |
| `./scripts/docker-run.sh` | Run Docker container |
| `./scripts/test-probes.sh` | Testa health probes |

## 🎯 Casos de Uso para Kubernetes

Esta aplicação demonstra:

1. **Health Checks** - Probes essenciais para o K8s
2. **Configuration Management** - Uso de variáveis de ambiente
3. **Graceful Shutdown** - Tratamento de sinais SIGTERM/SIGINT
4. **Logging** - Logs estruturados para observabilidade
5. **Multi-stage Docker Build** - Otimização de imagens
6. **Non-root User** - Segurança no container

## 🤝 Contribuindo

Contribuições são bem-vindas! Sinta-se à vontade para abrir issues e pull requests.

## 📝 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

## 👨‍💻 Autor

**Carlos Ferreira**

---

**💜 Feito com TypeScript + Express + Clean Architecture**
