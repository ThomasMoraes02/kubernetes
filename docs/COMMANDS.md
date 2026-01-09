# Comandos Úteis - K8s App

## Development

### Instalar dependências
```bash
npm install
```

### Rodar em modo desenvolvimento
```bash
npm run dev
```

### Build da aplicação
```bash
npm run build
# ou
./scripts/build.sh
```

### Rodar em produção
```bash
npm start
```

### Lint e Format
```bash
npm run lint
npm run format
```

## Docker

### Build da imagem
```bash
docker build -t k8s-app:latest .
# ou
./scripts/docker-build.sh
```

### Rodar container
```bash
docker run -p 3000:3000 --env-file .env k8s-app:latest
# ou
./scripts/docker-run.sh
```

### Ver logs do container
```bash
docker logs -f k8s-app-container
# ou
./scripts/docker-logs.sh
```

### Parar e remover container
```bash
docker stop k8s-app-container
docker rm k8s-app-container
```

## Testar Endpoints

### Usando curl
```bash
# Health check
curl http://localhost:3000/health | jq

# Liveness
curl http://localhost:3000/healthz | jq

# Readiness
curl http://localhost:3000/readyz | jq

# App info
curl http://localhost:3000/api/info | jq

# Home page
curl http://localhost:3000
```

### Usando script
```bash
./scripts/test-probes.sh
```

## Kubernetes

### Deploy básico
```bash
# ConfigMap
kubectl apply -f docs/k8s-examples/configmap.yaml

# Deployment
kubectl apply -f docs/k8s-examples/deployment.yaml

# Service
kubectl apply -f docs/k8s-examples/service.yaml
```

### Deploy completo
```bash
# Aplicar todos os manifestos
kubectl apply -f docs/k8s-examples/

# Verificar status
kubectl get all -l app=k8s-app

# Ver logs
kubectl logs -f deployment/k8s-app
```

### Port Forward
```bash
kubectl port-forward service/k8s-app-service 3000:80
```

### Scale
```bash
# Manual
kubectl scale deployment k8s-app --replicas=5

# Auto-scaling (após aplicar HPA)
kubectl apply -f docs/k8s-examples/hpa.yaml
kubectl get hpa
```

### Atualizar imagem
```bash
kubectl set image deployment/k8s-app k8s-app=k8s-app:v2.0.0
kubectl rollout status deployment/k8s-app
```

### Rollback
```bash
kubectl rollout undo deployment/k8s-app
kubectl rollout history deployment/k8s-app
```

### Debug
```bash
# Entrar no pod
kubectl exec -it <pod-name> -- /bin/sh

# Ver eventos
kubectl get events --sort-by=.metadata.creationTimestamp

# Descrever pod
kubectl describe pod <pod-name>
```

### Cleanup
```bash
kubectl delete -f docs/k8s-examples/
```

## URLs Úteis

- **Home**: http://localhost:3000
- **API Info**: http://localhost:3000/api/info
- **Health**: http://localhost:3000/health
- **Liveness**: http://localhost:3000/healthz
- **Readiness**: http://localhost:3000/readyz
- **Swagger**: http://localhost:3000/api-docs

## Dicas

### Watch logs em desenvolvimento
```bash
npm run dev
```

### Rebuild rápido
```bash
npm run build && npm start
```

### Docker com variáveis customizadas
```bash
docker run -p 3000:3000 \
  -e APP_NAME="My Custom App" \
  -e APP_MESSAGE="Hello World!" \
  k8s-app:latest
```

### Testar health check em loop
```bash
while true; do 
  curl -s http://localhost:3000/healthz | jq .status
  sleep 2
done
```

### Ver uso de recursos no K8s
```bash
kubectl top pods -l app=k8s-app
kubectl top nodes
```

### Exportar logs
```bash
kubectl logs deployment/k8s-app > app.log
```

### Verificar configuração
```bash
kubectl get configmap k8s-app-config -o yaml
```
