# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [2.0.0] - 2026-01-09

### Changed
- 🎨 Nova paleta de cores (azul/turquesa ao invés de roxo)
- 🔖 Badge v2.0 no header da landing page
- 📊 Versão atualizada para 2.0.0 em todos os arquivos
- 🎯 Tema visual mais moderno e profissional

### Updated
- Landing page com novo esquema de cores (#00b4db e #0083b0)
- Botões e elementos interativos com nova cor azul
- Documentação Swagger atualizada para v2.0.0
- ConfigMaps e variáveis de ambiente atualizadas

## [1.0.0] - 2026-01-09

### Added
- ✨ Initial release
- 🏗️ Clean Architecture implementation with 4 layers
- 🚀 Express.js server with TypeScript
- 📊 Kubernetes health probes (health, healthz, readyz)
- 📚 Swagger/OpenAPI documentation
- 🎨 Beautiful landing page about Kubernetes
- 🐳 Docker support with multi-stage build
- 🔧 Environment variables configuration
- 📝 Comprehensive logging with Winston
- 🛠️ Utility scripts for build, deploy, and testing
- 📖 Complete documentation (Architecture, API, Kubernetes)
- 🔐 Security best practices (non-root user, helmet)
- ♻️ Graceful shutdown handling
- 📦 Kubernetes manifests examples (Deployment, Service, HPA, Ingress)

### Features
- `/health` - Complete health check endpoint
- `/healthz` - Liveness probe for Kubernetes
- `/readyz` - Readiness probe for Kubernetes
- `/api/info` - Application information and environment variables
- `/api-docs` - Interactive Swagger documentation
- `/` - Landing page with K8s information

### Documentation
- README.md - Project overview and quick start
- docs/architecture.md - Clean Architecture details
- docs/kubernetes.md - Complete Kubernetes deployment guide
- docs/api.md - API documentation
- docs/COMMANDS.md - Useful commands reference

### Scripts
- scripts/build.sh - Build application
- scripts/docker-build.sh - Build Docker image
- scripts/docker-run.sh - Run Docker container
- scripts/docker-logs.sh - View container logs
- scripts/test-probes.sh - Test health probes
