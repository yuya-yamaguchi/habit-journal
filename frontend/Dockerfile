# 開発用のイメージ。アプリのコードは compose.yaml でマウントするので、ここでは依存だけ入れる
FROM node:22

WORKDIR /app

# package.json だけ先にコピーする。コードを変えても npm ci がキャッシュで再利用される
COPY package.json package-lock.json ./
RUN npm ci

EXPOSE 5173
CMD ["npm", "run", "dev"]
