FROM docker.io/node:24-slim AS builder
RUN corepack enable
WORKDIR /app
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml .npmrc ./
RUN --mount=type=cache,id=pnpm,target=/pnpm/store \
  pnpm install --store-dir=/pnpm/store --frozen-lockfile
COPY . /app
ARG DIRECTUS_PUBLIC_URL
ARG VITE_DIRECTUS_PUBLIC_URL
ENV DIRECTUS_PUBLIC_URL=${DIRECTUS_PUBLIC_URL}
ENV VITE_DIRECTUS_PUBLIC_URL=${VITE_DIRECTUS_PUBLIC_URL}
RUN pnpm run build

FROM docker.io/nginx:alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=builder /app/dist/ /usr/share/nginx/html/
EXPOSE 3000
