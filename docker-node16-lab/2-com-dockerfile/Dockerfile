# Abordagem 2: Dockerfile
#
# Aqui construimos nossa PROPRIA imagem, ja com o codigo e as dependencias
# "assadas" dentro dela. Isso deixa o start do container instantaneo
# (nao precisa rodar npm install toda vez) e gera uma imagem que pode
# ser versionada, publicada em um registry e reutilizada em qualquer lugar.

# FROM: imagem base sobre a qual construimos a nossa. node:16-alpine e o
# Node.js 16 numa distribuicao Linux minima (Alpine), o que deixa a imagem final menor.
FROM node:16-alpine

# WORKDIR: cria (se nao existir) e entra nessa pasta dentro da imagem.
# Todo comando RUN/COPY/CMD seguinte roda a partir daqui.
WORKDIR /usr/src/app

# COPY package*.json ./: copia so os arquivos de manifesto de dependencias primeiro.
# Isso aproveita o cache de camadas do Docker: se o codigo mudar mas as
# dependencias nao, o "npm install" nao precisa rodar de novo no proximo build.
COPY package*.json ./

# RUN: executa um comando durante o BUILD da imagem (nao em runtime).
# Aqui instalamos as dependencias de producao.
RUN npm install --omit=dev

# COPY . .: copia o restante do codigo da aplicacao para dentro da imagem.
COPY . .

# EXPOSE: documenta qual porta a aplicacao usa dentro do container.
# (Nao publica a porta sozinho; isso e feito com -p no docker run ou "ports" no compose.)
EXPOSE 3000

# CMD: comando padrao executado quando o container inicia (pode ser sobrescrito).
CMD ["node", "server.js"]
