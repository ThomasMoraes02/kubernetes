┌───────────────────────────────────────────────────────────────────┐
│                         CLUSTER KUBERNETES                        │
│           (conjunto de instâncias EC2 gerenciadas juntas)          │
│                                                                     │
│   ┌───────────────────┐   Control Plane                            │
│   │  Node "Master"    │   (cérebro do cluster: API, Scheduler,     │
│   │  (control plane)  │    Controller Manager, etcd)               │
│   └───────────────────┘                                             │
│                                                                     │
│   ┌───────────────────┐     ┌───────────────────┐     ┌───────────────────┐
│   │   NODE 1 (EC2)    │     │   NODE 2 (EC2)    │     │   NODE 3 (EC2)    │
│   │  "Worker"         │     │  "Worker"         │     │  "Worker"         │
│   │                   │     │                   │     │                   │
│   │  ┌─────────────┐  │     │  ┌─────────────┐  │     │  ┌─────────────┐  │
│   │  │  Pod         │  │     │  │  Pod         │  │     │  │  Pod         │  │
│   │  │  (Nginx)     │  │     │  │  (Postgres)  │  │     │  │  (Node.js)   │  │
│   │  └─────────────┘  │     │  └─────────────┘  │     │  └─────────────┘  │
│   │                   │     │                   │     │  ┌─────────────┐  │
│   │                   │     │                   │     │  │  Pod         │  │
│   │                   │     │                   │     │  │  (Node.js)   │  │
│   │                   │     │                   │     │  └─────────────┘  │
│   └───────────────────┘     └───────────────────┘     └───────────────────┘
│                                                                     │
└───────────────────────────────────────────────────────────────────┘

           ▲
           │ gerencia a quantidade de réplicas do Pod Node.js
┌──────────┴─────────────┐
│      DEPLOYMENT        │
│  "quero sempre 2       │
│   Pods de Node.js      │
│   rodando"             │
└────────────────────────┘