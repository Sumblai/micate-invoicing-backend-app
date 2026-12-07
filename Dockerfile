# Micate — backend NestJS (Fly.io)
FROM node:22-alpine

# pnpm via corepack (versão definida em package.json#packageManager)
RUN corepack enable

WORKDIR /app

# Dependências (camada cacheável)
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN pnpm install --frozen-lockfile

# Código e build
COPY . .
RUN pnpm exec prisma generate
RUN pnpm run build

ENV NODE_ENV=production
ENV PORT=8080
EXPOSE 8080

# Garante o schema na BD e arranca o servidor (processadores incluídos)
CMD ["sh", "-c", "pnpm exec prisma db push --skip-generate && node dist/main.js"]
