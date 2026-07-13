# Abordagem 3: apenas via comando no terminal (sem Dockerfile, sem Compose)

Aqui nao existe nenhum arquivo de configuracao do Docker. Tudo e feito com
um unico comando `docker run`, usando a imagem oficial `node:16` e montando
o codigo da pasta `app/` como volume — igual a abordagem 1, mas escrito
"na mao" em vez de num docker-compose.yml.

Rode a partir da RAIZ do projeto `docker-node16-lab/`:

```bash
docker run \
  --name node16-lab-terminal \
  -it --rm \
  -p 3000:3000 \
  -v "$(pwd)/app:/usr/src/app" \
  -w /usr/src/app \
  -e PORT=3000 \
  node:16 \
  sh -c "npm install && node server.js"
```

## O que cada parte faz

- `docker run` — cria e inicia um novo container a partir de uma imagem.
- `--name node16-lab-terminal` — da um nome fixo ao container (facilita usar `docker logs`, `docker stop`, etc. depois).
- `-it` — modo interativo com terminal alocado (`-i` mantem STDIN aberto, `-t` aloca um pseudo-TTY). Deixa o log do servidor aparecendo no seu terminal e permite parar com `Ctrl+C`.
- `--rm` — remove o container automaticamente quando ele para, evitando acumular containers antigos parados.
- `-p 3000:3000` — publica a porta: `HOST:CONTAINER`. Traduz requisicoes em `localhost:3000` da sua maquina para a porta 3000 dentro do container.
- `-v "$(pwd)/app:/usr/src/app"` — monta (bind mount) a pasta `app/` do seu computador dentro do container em `/usr/src/app`. E o que substitui o "COPY" de um Dockerfile: o codigo vem do host, nao de uma imagem.
- `-w /usr/src/app` — define o diretorio de trabalho dentro do container (equivalente ao `WORKDIR` do Dockerfile). Os comandos depois da imagem rodam a partir dessa pasta.
- `-e PORT=3000` — define uma variavel de ambiente dentro do container.
- `node:16` — a imagem a usar (baixada automaticamente do Docker Hub se ainda nao existir localmente).
- `sh -c "npm install && node server.js"` — comando executado dentro do container: primeiro instala as dependencias do `package.json`, depois inicia o servidor. Sobrescreve o comando padrao da imagem `node:16`.

## Outros comandos uteis

```bash
# ver containers rodando
docker ps

# ver logs de um container rodando em background (sem -it)
docker logs -f node16-lab-terminal

# entrar dentro do container para inspecionar (debug)
docker exec -it node16-lab-terminal sh

# parar o container (se nao usou --rm, ele fica parado; com --rm ele some)
docker stop node16-lab-terminal

# remover a imagem baixada (libera espaco em disco)
docker rmi node:16
```

## Rodando em background (detached)

Se quiser rodar sem travar o terminal, troque `-it` por `-d` (detached):

```bash
docker run -d \
  --name node16-lab-terminal \
  -p 3000:3000 \
  -v "$(pwd)/app:/usr/src/app" \
  -w /usr/src/app \
  -e PORT=3000 \
  node:16 \
  sh -c "npm install && node server.js"
```

`-d` = `--detach`: o container roda em segundo plano e o comando retorna
o terminal imediatamente, mostrando so o ID do container.
