# Docker Node.js 16 — Laboratorio dos 3 Caminhos

Projeto didatico para aprender 3 formas diferentes de rodar a mesma
aplicacao Node.js 16 com Docker. A aplicacao (pasta `app/`) e um servidor
Express minimo que responde na porta 3000.

```
docker-node16-lab/
├── app/                          # codigo da aplicacao (compartilhado pelas 3 abordagens)
│   ├── package.json
│   └── server.js
├── 1-compose-sem-dockerfile/     # Docker Compose usando a imagem oficial node:16 direto
│   └── docker-compose.yml
├── 2-com-dockerfile/             # Dockerfile + Docker Compose usando "build:"
│   ├── Dockerfile
│   └── docker-compose.yml
└── 3-somente-terminal/           # so docker run, sem nenhum arquivo de config
    └── comandos.md
```

## 1. Compose sem Dockerfile

```bash
cd 1-compose-sem-dockerfile
docker compose up
```

Usa a imagem oficial `node:16` do Docker Hub e monta a pasta `app/` como
volume dentro do container (`volumes:`). O `command:` instrui o container
a rodar `npm install && node server.js` toda vez que sobe.

- **Vantagem**: nao precisa escrever/manter um Dockerfile; otimo para
  prototipar rapido ou rodar scripts pontuais.
- **Desvantagem**: instala as dependencias toda vez que o container inicia
  (mais lento) e nao gera uma imagem "pronta" que voce possa publicar ou
  distribuir para outra maquina/cluster.

Acesse: http://localhost:3000
Parar: `Ctrl+C` e depois `docker compose down`.

## 2. Com Dockerfile

```bash
cd 2-com-dockerfile
docker compose up --build
```

O Compose usa `build:` (em vez de `image:`) para construir uma imagem
customizada a partir do `Dockerfile`. As dependencias (`npm install`) sao
instaladas em tempo de **build**, ficando "assadas" dentro da imagem.

- **Vantagem**: a imagem resultante e autossuficiente, versionavel
  (`docker tag`), publicavel num registry (Docker Hub, ECR, GHCR...) e
  reutilizavel — e o jeito que voce leva para producao/Kubernetes.
- **Desvantagem**: precisa reconstruir a imagem (`--build`) sempre que o
  codigo ou as dependencias mudarem.

Acesse: http://localhost:3000
Parar: `Ctrl+C` e depois `docker compose down`.

## 3. Somente via terminal

```bash
cd docker-node16-lab   # raiz do lab, nao entre na pasta 3-somente-terminal
```

Veja o comando completo e a explicacao linha a linha em
[`3-somente-terminal/comandos.md`](3-somente-terminal/comandos.md).
Conceitualmente e igual a abordagem 1 (imagem oficial + volume), mas sem
nenhum arquivo `docker-compose.yml` — tudo escrito na mao com `docker run`
e suas flags (`-p`, `-v`, `-w`, `-e`, etc).

- **Vantagem**: nao depende de nenhum arquivo, bom para entender o que o
  Compose faz "por baixo dos panos" e para comandos de uso unico/debug.
  - **Desvantagem**: comando longo e dificil de repetir/versionar; em
  equipe, o docker-compose.yml documenta e padroniza isso melhor.

## Resumo comparativo

| | Precisa de arquivo Docker? | Onde instala dependencias | Gera imagem propria? | Melhor para |
|---|---|---|---|---|
| 1. Compose sem Dockerfile | Nao (so compose.yml) | Em runtime, toda subida | Nao | Prototipagem rapida |
| 2. Com Dockerfile | Sim | Em build-time (uma vez) | Sim | Producao / Kubernetes |
| 3. Somente terminal | Nao (nenhum arquivo) | Em runtime, toda subida | Nao | Testes pontuais / aprendizado |

Em geral, para deploy real (inclusive no restante deste repositorio
`kubernetes`, que usa a abordagem 2 no `Dockerfile` da raiz) voce sempre
quer uma imagem construida com Dockerfile: ela e o artefato que vai para
o registry e depois para o cluster Kubernetes.
