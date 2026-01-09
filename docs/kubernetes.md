# Guia de Deploy no Kubernetes

Este guia mostra como fazer o deploy da aplicação no Kubernetes.

## Pré-requisitos

- Kubernetes cluster (Minikube, Kind, GKE, EKS, AKS, etc.)
- kubectl configurado
- Docker para build da imagem

## 1. Build e Push da Imagem

### Build Local

```bash
docker build -t k8s-app:v1.0.0 .
```

### Tag para Registry

```bash
# Docker Hub
docker tag k8s-app:v1.0.0 seu-usuario/k8s-app:v1.0.0

# Google Container Registry
docker tag k8s-app:v1.0.0 gcr.io/seu-projeto/k8s-app:v1.0.0

# Amazon ECR
docker tag k8s-app:v1.0.0 123456789012.dkr.ecr.us-east-1.amazonaws.com/k8s-app:v1.0.0
```

### Push para Registry

```bash
docker push seu-usuario/k8s-app:v1.0.0
```

## 2. ConfigMap

Crie um ConfigMap para variáveis de ambiente não sensíveis:

```yaml
apiVersion: v1
kind: ConfigMap
metadata:
  name: k8s-app-config
data:
  APP_NAME: "K8s Example App"
  APP_VERSION: "1.0.0"
  NODE_ENV: "production"
  APP_MESSAGE: "Welcome to Kubernetes World!"
  APP_AUTHOR: "FullCycle"
  CLUSTER_NAME: "production-cluster"
  NAMESPACE: "default"
  ENABLE_SWAGGER: "true"
  ENABLE_METRICS: "true"
```

Aplicar:

```bash
kubectl apply -f configmap.yaml
```

## 3. Secret (Opcional)

Para dados sensíveis:

```yaml
apiVersion: v1
kind: Secret
metadata:
  name: k8s-app-secrets
type: Opaque
stringData:
  DATABASE_URL: "postgresql://user:pass@host:5432/db"
  API_KEY: "seu-api-key-secreto"
```

```bash
kubectl apply -f secret.yaml
```

## 4. Deployment

Crie o Deployment com as configurações de probes:

```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: k8s-app
  labels:
    app: k8s-app
spec:
  replicas: 3
  selector:
    matchLabels:
      app: k8s-app
  template:
    metadata:
      labels:
        app: k8s-app
    spec:
      containers:
      - name: k8s-app
        image: seu-usuario/k8s-app:v1.0.0
        ports:
        - containerPort: 3000
          name: http
        env:
        - name: PORT
          value: "3000"
        envFrom:
        - configMapRef:
            name: k8s-app-config
        # - secretRef:
        #     name: k8s-app-secrets
        
        # Liveness Probe - verifica se o container está vivo
        livenessProbe:
          httpGet:
            path: /healthz
            port: 3000
          initialDelaySeconds: 10
          periodSeconds: 10
          timeoutSeconds: 3
          failureThreshold: 3
        
        # Readiness Probe - verifica se está pronto para receber tráfego
        readinessProbe:
          httpGet:
            path: /readyz
            port: 3000
          initialDelaySeconds: 5
          periodSeconds: 5
          timeoutSeconds: 3
          failureThreshold: 3
        
        # Startup Probe - para apps que demoram para iniciar
        startupProbe:
          httpGet:
            path: /healthz
            port: 3000
          initialDelaySeconds: 0
          periodSeconds: 5
          timeoutSeconds: 3
          failureThreshold: 30
        
        resources:
          requests:
            memory: "128Mi"
            cpu: "100m"
          limits:
            memory: "256Mi"
            cpu: "200m"
```

Aplicar:

```bash
kubectl apply -f deployment.yaml
```

## 5. Service

Exponha a aplicação com um Service:

```yaml
apiVersion: v1
kind: Service
metadata:
  name: k8s-app-service
spec:
  selector:
    app: k8s-app
  ports:
  - protocol: TCP
    port: 80
    targetPort: 3000
  type: LoadBalancer  # ou ClusterIP, NodePort
```

```bash
kubectl apply -f service.yaml
```

## 6. HorizontalPodAutoscaler (Opcional)

Para auto-scaling baseado em CPU:

```yaml
apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata:
  name: k8s-app-hpa
spec:
  scaleTargetRef:
    apiVersion: apps/v1
    kind: Deployment
    name: k8s-app
  minReplicas: 2
  maxReplicas: 10
  metrics:
  - type: Resource
    resource:
      name: cpu
      target:
        type: Utilization
        averageUtilization: 70
```

```bash
kubectl apply -f hpa.yaml
```

## 7. Ingress (Opcional)

Para expor via domínio:

```yaml
apiVersion: networking.k8s.io/v1
kind: Ingress
metadata:
  name: k8s-app-ingress
  annotations:
    nginx.ingress.kubernetes.io/rewrite-target: /
spec:
  rules:
  - host: k8s-app.exemplo.com
    http:
      paths:
      - path: /
        pathType: Prefix
        backend:
          service:
            name: k8s-app-service
            port:
              number: 80
```

```bash
kubectl apply -f ingress.yaml
```

## Comandos Úteis

### Verificar Status

```bash
# Pods
kubectl get pods -l app=k8s-app

# Deployment
kubectl get deployment k8s-app

# Service
kubectl get service k8s-app-service

# Logs
kubectl logs -f deployment/k8s-app

# Descrever pod
kubectl describe pod <pod-name>
```

### Testar Probes

```bash
# Port forward para testar localmente
kubectl port-forward service/k8s-app-service 3000:80

# Testar endpoints
curl http://localhost:3000/healthz
curl http://localhost:3000/readyz
curl http://localhost:3000/health
curl http://localhost:3000/api/info
```

### Atualizar Deployment

```bash
# Atualizar imagem
kubectl set image deployment/k8s-app k8s-app=seu-usuario/k8s-app:v1.1.0

# Ver status do rollout
kubectl rollout status deployment/k8s-app

# Ver histórico
kubectl rollout history deployment/k8s-app

# Rollback
kubectl rollout undo deployment/k8s-app
```

### Escalar

```bash
# Manual
kubectl scale deployment k8s-app --replicas=5

# Verificar
kubectl get pods -l app=k8s-app
```

### Debug

```bash
# Entrar no container
kubectl exec -it <pod-name> -- /bin/sh

# Ver logs de um container específico
kubectl logs <pod-name> -c k8s-app

# Eventos
kubectl get events --sort-by=.metadata.creationTimestamp
```

## Entendendo os Probes

### Liveness Probe (`/healthz`)

- **Propósito**: Detectar se o container precisa ser reiniciado
- **Ação em falha**: Kubernetes reinicia o container
- **Uso**: Detectar deadlocks, processos travados

### Readiness Probe (`/readyz`)

- **Propósito**: Detectar se o container pode receber tráfego
- **Ação em falha**: Remove o pod do Service (não recebe tráfego)
- **Uso**: Tempo de inicialização, dependências não prontas

### Startup Probe (`/healthz`)

- **Propósito**: Detectar quando aplicação terminou de iniciar
- **Ação em falha**: Reinicia o container
- **Uso**: Aplicações com inicialização lenta

## Configurações Recomendadas

### Desenvolvimento

```yaml
replicas: 1
resources:
  requests:
    memory: "64Mi"
    cpu: "50m"
  limits:
    memory: "128Mi"
    cpu: "100m"
```

### Produção

```yaml
replicas: 3
resources:
  requests:
    memory: "128Mi"
    cpu: "100m"
  limits:
    memory: "256Mi"
    cpu: "200m"

# Com HPA
minReplicas: 2
maxReplicas: 10
```

## Melhores Práticas

1. **Sempre defina resource requests e limits**
2. **Use ConfigMaps para configuração**
3. **Use Secrets para dados sensíveis**
4. **Configure probes adequadamente**
5. **Use tags específicas de imagem (não `:latest`)**
6. **Implemente graceful shutdown**
7. **Use HPA para auto-scaling**
8. **Configure logs estruturados**
9. **Use namespaces para isolamento**
10. **Implemente monitoring e alertas**

## Troubleshooting

### Pod não inicia

```bash
kubectl describe pod <pod-name>
kubectl logs <pod-name>
```

Causas comuns:
- Imagem não encontrada
- ImagePullBackOff
- CrashLoopBackOff
- Recursos insuficientes

### Probes falhando

```bash
# Ver eventos
kubectl describe pod <pod-name> | grep -A 5 Events

# Testar probe manualmente
kubectl exec <pod-name> -- curl http://localhost:3000/healthz
```

### Service não responde

```bash
# Verificar endpoints
kubectl get endpoints k8s-app-service

# Verificar se pods estão prontos
kubectl get pods -l app=k8s-app

# Port forward para testar
kubectl port-forward <pod-name> 3000:3000
```

## Recursos Adicionais

- [Kubernetes Documentation](https://kubernetes.io/docs/)
- [Configure Liveness, Readiness and Startup Probes](https://kubernetes.io/docs/tasks/configure-pod-container/configure-liveness-readiness-startup-probes/)
- [Resource Management](https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/)
- [Horizontal Pod Autoscaling](https://kubernetes.io/docs/tasks/run-application/horizontal-pod-autoscale/)

---

**💡 Dica**: Use os manifestos YAML fornecidos como base e adapte para suas necessidades específicas!
