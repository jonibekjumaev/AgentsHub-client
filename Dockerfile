# AiHubs web client (Next.js 14, standalone output). Built and run by the API repo's deploy/docker-compose.prod.yml;
# see docs/DEPLOY.md there.

# Same Node as CI and the tests (22 LTS); Debian slim, so sharp's prebuilt Linux binary fits (glibc).
FROM node:22-bookworm-slim AS base
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1

# 1) Dependencies only: cached until package.json or yarn.lock change.
FROM base AS deps
COPY package.json yarn.lock ./
RUN yarn install --frozen-lockfile --network-timeout 600000

# 2) Build. NEXT_PUBLIC_* are written into the browser bundle at build time, so they are build args, not runtime env:
#    a new domain means a new build.
FROM deps AS build
ARG NEXT_PUBLIC_API_URL
ARG NEXT_PUBLIC_API_GRAPHQL_URL
ARG NEXT_PUBLIC_API_WS
ARG NEXT_PUBLIC_SITE_URL
ENV NEXT_PUBLIC_API_URL=$NEXT_PUBLIC_API_URL \
    NEXT_PUBLIC_API_GRAPHQL_URL=$NEXT_PUBLIC_API_GRAPHQL_URL \
    NEXT_PUBLIC_API_WS=$NEXT_PUBLIC_API_WS \
    NEXT_PUBLIC_SITE_URL=$NEXT_PUBLIC_SITE_URL
COPY . .
RUN yarn build

# 3) Runtime: the standalone server and the files it serves, nothing else; runs as the unprivileged `node` user.
FROM base AS runtime
ENV NODE_ENV=production \
    PORT=3000 \
    HOSTNAME=0.0.0.0
COPY --from=build --chown=node:node /app/.next/standalone ./
COPY --from=build --chown=node:node /app/.next/static ./.next/static
COPY --from=build --chown=node:node /app/public ./public
# next-i18next reads its config and public/locales from the working directory at runtime (serverSideTranslations)
COPY --from=build --chown=node:node /app/next-i18next.config.js ./
USER node
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=5s --start-period=30s --retries=3 \
  CMD node -e "fetch('http://127.0.0.1:3000/').then((r) => process.exit(r.status < 500 ? 0 : 1)).catch(() => process.exit(1))"
CMD ["node", "server.js"]
