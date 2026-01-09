# Arquitetura da Aplicação

## Clean Architecture

Esta aplicação segue os princípios da Clean Architecture (Arquitetura Limpa), proposta por Robert C. Martin (Uncle Bob).

## Camadas

### 1. Domain (Domínio)

A camada mais interna, contém as regras de negócio essenciais da aplicação.

**Responsabilidades:**
- Definir entidades de negócio
- Definir interfaces de repositórios
- Não depende de nenhuma outra camada

**Estrutura:**
```
domain/
├── entities/           # Entidades de negócio
│   ├── AppInfo.ts
│   ├── HealthStatus.ts
│   └── ProbeStatus.ts
└── repositories/       # Contratos de repositórios
    ├── IAppInfoRepository.ts
    └── IHealthRepository.ts
```

### 2. Application (Aplicação)

Contém os casos de uso da aplicação, orquestrando o fluxo de dados.

**Responsabilidades:**
- Implementar casos de uso
- Coordenar operações entre repositórios
- Conter lógica de aplicação (não de negócio)

**Estrutura:**
```
application/
└── use-cases/
    ├── GetAppInfoUseCase.ts
    ├── GetHealthStatusUseCase.ts
    ├── GetLivenessStatusUseCase.ts
    └── GetReadinessStatusUseCase.ts
```

### 3. Infrastructure (Infraestrutura)

Implementa os detalhes técnicos e interfaces externas.

**Responsabilidades:**
- Implementar repositórios
- Gerenciar configurações
- Prover serviços de infraestrutura (logging, etc.)

**Estrutura:**
```
infrastructure/
├── config/
│   └── config.ts           # Gerenciamento de configurações
├── logging/
│   └── Logger.ts           # Sistema de logs
└── repositories/
    ├── AppInfoRepository.ts
    └── HealthRepository.ts
```

### 4. Presentation (Apresentação)

Camada de interface com o mundo externo (HTTP, CLI, etc.).

**Responsabilidades:**
- Receber requisições HTTP
- Validar entrada de dados
- Formatar respostas
- Gerenciar rotas

**Estrutura:**
```
presentation/
├── controllers/
│   ├── AppInfoController.ts
│   └── HealthController.ts
├── middlewares/
│   ├── ErrorMiddleware.ts
│   └── LoggerMiddleware.ts
├── routes/
│   └── Routes.ts
└── swagger/
    └── swagger.ts
```

## Fluxo de Dados

```
HTTP Request
    ↓
[Routes] → [Controller] → [Use Case] → [Repository] → [Entity]
    ↑           ↑             ↑            ↑
    |           |             |            └── Domain Layer
    |           |             └── Application Layer
    |           └── Presentation Layer
    └── Presentation Layer
```

## Princípios Aplicados

### 1. Dependency Inversion (Inversão de Dependências)

As camadas internas não conhecem as camadas externas. As dependências apontam sempre para dentro.

### 2. Single Responsibility (Responsabilidade Única)

Cada classe tem uma única razão para mudar.

**Exemplo:**
- `GetAppInfoUseCase` - Apenas busca informações da aplicação
- `AppInfoRepository` - Apenas gerencia dados de informação da aplicação

### 3. Open/Closed Principle (Aberto/Fechado)

Aberto para extensão, fechado para modificação.

**Exemplo:**
- Novos health checks podem ser adicionados sem modificar código existente

### 4. Interface Segregation (Segregação de Interfaces)

Interfaces específicas e focadas.

**Exemplo:**
- `IAppInfoRepository` - Apenas operações de informação
- `IHealthRepository` - Apenas operações de health

## Benefícios

### 1. Testabilidade

Cada camada pode ser testada independentemente:

```typescript
// Testando Use Case com mock de repository
const mockRepository = {
  getAppInfo: jest.fn().mockReturnValue({...})
};
const useCase = new GetAppInfoUseCase(mockRepository);
```

### 2. Manutenibilidade

Mudanças em uma camada não afetam outras:
- Trocar Express por Fastify: apenas camada de Presentation
- Trocar sistema de logs: apenas Infrastructure
- Adicionar regra de negócio: apenas Domain/Application

### 3. Escalabilidade

Fácil adicionar novos recursos:
- Novo endpoint: novo Controller + Use Case
- Nova fonte de dados: novo Repository
- Nova regra de negócio: novo Use Case

### 4. Independência de Frameworks

A lógica de negócio não depende de frameworks específicos:
- Pode trocar Express por outro framework
- Pode adicionar GraphQL sem mudanças no core

## Padrões de Design Utilizados

### 1. Repository Pattern

Abstração para acesso a dados:

```typescript
interface IHealthRepository {
  getHealthStatus(): Promise<HealthStatus>;
  getLivenessStatus(): Promise<ProbeStatus>;
  getReadinessStatus(): Promise<ProbeStatus>;
}
```

### 2. Dependency Injection

Injeção de dependências via construtor:

```typescript
class HealthController {
  constructor(
    private readonly getHealthStatusUseCase: GetHealthStatusUseCase,
    private readonly getLivenessStatusUseCase: GetLivenessStatusUseCase,
    private readonly getReadinessStatusUseCase: GetReadinessStatusUseCase,
  ) {}
}
```

### 3. Use Case Pattern

Cada ação é um caso de uso isolado:

```typescript
class GetHealthStatusUseCase {
  execute(): Promise<HealthStatus> {
    // Lógica do caso de uso
  }
}
```

## Clean Code

### Nomenclatura Clara

```typescript
// ✅ Bom
class GetAppInfoUseCase { }
async getHealthStatus(): Promise<HealthStatus> { }

// ❌ Ruim
class GI { }
async get(): Promise<any> { }
```

### Funções Pequenas

Cada função faz apenas uma coisa:

```typescript
// ✅ Bom
async getHealth(req: Request, res: Response): Promise<void> {
  const healthStatus = await this.getHealthStatusUseCase.execute();
  const statusCode = healthStatus.status === 'healthy' ? 200 : 503;
  res.status(statusCode).json(healthStatus);
}
```

### Comentários Desnecessários

O código deve ser auto-explicativo:

```typescript
// ✅ Bom - código claro, sem necessidade de comentário
const uptime = Date.now() - this.startTime;

// ❌ Ruim - comentário desnecessário
// Calculate uptime
const uptime = Date.now() - this.startTime;
```

## Extensibilidade

### Adicionar Novo Endpoint

1. Criar entidade no Domain (se necessário)
2. Criar interface no Domain
3. Criar Use Case no Application
4. Implementar Repository no Infrastructure
5. Criar Controller no Presentation
6. Adicionar rota

### Adicionar Nova Verificação de Health

```typescript
// 1. Em HealthRepository
async getHealthStatus(): Promise<HealthStatus> {
  const checks: HealthCheck[] = [
    this.checkDatabase(),
    this.checkCache(),
    this.checkExternalAPI(), // Nova verificação
  ];
  // ...
}
```

## Considerações para Kubernetes

A arquitetura facilita:

1. **Health Probes** - Isolados em repositórios específicos
2. **Configuration** - Centralizada em config layer
3. **Logging** - Estruturado e configurável
4. **Graceful Shutdown** - Tratamento no server.ts

---

Esta arquitetura garante uma aplicação:
- ✅ Limpa e organizada
- ✅ Fácil de testar
- ✅ Fácil de manter
- ✅ Fácil de escalar
- ✅ Independente de frameworks
