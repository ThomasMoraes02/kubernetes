# API Documentation

## Base URL

```
http://localhost:3000
```

## Endpoints

### Home

#### GET /

Landing page da aplicação com informações visuais sobre Kubernetes.

**Response:**
- Content-Type: `text/html`
- Status: `200 OK`

---

### Health Endpoints

#### GET /health

Health check completo com verificações detalhadas.

**Response:**

```json
{
  "status": "healthy",
  "checks": [
    {
      "name": "api",
      "status": "pass",
      "message": "API is operational"
    },
    {
      "name": "memory",
      "status": "pass",
      "message": "Memory usage: 45MB / 128MB"
    },
    {
      "name": "uptime",
      "status": "pass",
      "message": "Uptime: 123456ms"
    }
  ],
  "timestamp": "2024-01-09T10:30:00.000Z"
}
```

**Status Codes:**
- `200 OK` - Aplicação saudável
- `503 Service Unavailable` - Aplicação com problemas

---

#### GET /healthz

Liveness probe para Kubernetes.

Verifica se a aplicação está viva e respondendo.

**Response:**

```json
{
  "status": "ok",
  "timestamp": "2024-01-09T10:30:00.000Z",
  "uptime": 123456
}
```

**Status Codes:**
- `200 OK` - Aplicação viva
- `500 Internal Server Error` - Aplicação não respondendo

**Kubernetes Configuration:**

```yaml
livenessProbe:
  httpGet:
    path: /healthz
    port: 3000
  initialDelaySeconds: 10
  periodSeconds: 10
  timeoutSeconds: 3
  failureThreshold: 3
```

---

#### GET /readyz

Readiness probe para Kubernetes.

Verifica se a aplicação está pronta para receber tráfego.

**Response:**

```json
{
  "status": "ok",
  "timestamp": "2024-01-09T10:30:00.000Z",
  "uptime": 123456
}
```

**Status Codes:**
- `200 OK` - Pronta para receber tráfego
- `503 Service Unavailable` - Não pronta (em inicialização)

**Kubernetes Configuration:**

```yaml
readinessProbe:
  httpGet:
    path: /readyz
    port: 3000
  initialDelaySeconds: 5
  periodSeconds: 5
  timeoutSeconds: 3
  failureThreshold: 3
```

---

### Info Endpoints

#### GET /api/info

Retorna informações da aplicação e variáveis de ambiente.

**Response:**

```json
{
  "name": "K8s Example App",
  "version": "1.0.0",
  "environment": "production",
  "message": "Welcome to Kubernetes World!",
  "author": "Carlos Ferreira",
  "clusterName": "production-cluster",
  "namespace": "default",
  "uptime": 123456789,
  "timestamp": "2024-01-09T10:30:00.000Z"
}
```

**Status Codes:**
- `200 OK` - Sucesso
- `500 Internal Server Error` - Erro ao buscar informações

---

#### GET /api/env

Alias para `/api/info`. Retorna as mesmas informações.

---

### Documentation

#### GET /api-docs

Documentação interativa Swagger/OpenAPI.

**Response:**
- Content-Type: `text/html`
- Interface Swagger UI interativa

---

## Response Format

### Success Response

```json
{
  "data": { ... },
  "status": "success"
}
```

### Error Response

```json
{
  "error": "Error message",
  "message": "Detailed error description",
  "timestamp": "2024-01-09T10:30:00.000Z"
}
```

## HTTP Status Codes

| Code | Description |
|------|-------------|
| 200 | OK - Requisição bem sucedida |
| 500 | Internal Server Error - Erro no servidor |
| 503 | Service Unavailable - Serviço indisponível |

## Headers

### Request Headers

```
Accept: application/json
```

### Response Headers

```
Content-Type: application/json
X-Powered-By: Express
```

## Examples

### cURL

```bash
# Health check
curl -X GET http://localhost:3000/health

# Liveness probe
curl -X GET http://localhost:3000/healthz

# Readiness probe
curl -X GET http://localhost:3000/readyz

# App info
curl -X GET http://localhost:3000/api/info
```

### JavaScript (Fetch)

```javascript
// Get app info
fetch('http://localhost:3000/api/info')
  .then(response => response.json())
  .then(data => console.log(data))
  .catch(error => console.error('Error:', error));

// Check health
fetch('http://localhost:3000/health')
  .then(response => response.json())
  .then(data => console.log('Health:', data.status))
  .catch(error => console.error('Error:', error));
```

### Python

```python
import requests

# Get app info
response = requests.get('http://localhost:3000/api/info')
data = response.json()
print(data)

# Check health
response = requests.get('http://localhost:3000/health')
health = response.json()
print(f"Status: {health['status']}")
```

## Rate Limiting

Atualmente não há rate limiting implementado. Para produção, considere adicionar:

- Express rate limiter
- API Gateway com rate limiting
- Kubernetes Ingress com rate limiting

## Authentication

Esta aplicação de exemplo não possui autenticação. Para produção, considere:

- JWT tokens
- OAuth 2.0
- API keys
- mTLS

## CORS

CORS está habilitado para todos os origins. Configure adequadamente para produção.

## Monitoring

Recomendações para monitoramento:

1. **Prometheus** - Métricas
2. **Grafana** - Visualização
3. **ELK Stack** - Logs
4. **Jaeger** - Tracing

## Versioning

API versioning pode ser implementado via:

- URL path: `/api/v1/info`
- Headers: `Accept-Version: v1`
- Query params: `/api/info?version=1`

---

**📚 Para documentação interativa completa, acesse `/api-docs` quando a aplicação estiver rodando.**
