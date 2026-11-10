FROM docker.io/node:24-slim AS builder
RUN corepack enable
WORKDIR /app
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml .npmrc ./
RUN --mount=type=cache,id=pnpm,target=/pnpm/store \
  pnpm install --store-dir=/pnpm/store --frozen-lockfile
COPY . /app
ARG DIRECTUS_PUBLIC_URL
ENV DIRECTUS_PUBLIC_URL=${DIRECTUS_PUBLIC_URL}
RUN pnpm run build

FROM docker.io/node:24-slim AS runner
ENV NODE_ENV=production
ENV HOSTNAME=0.0.0.0
ENV PORT=3000

COPY --from=builder --chown=node:node /app/.next/standalone ./
COPY --from=builder --chown=node:node /app/public ./public
COPY --from=builder --chown=node:node /app/.next/static ./.next/static

USER node
EXPOSE 3000
CMD [ "node", "server.js" ]
