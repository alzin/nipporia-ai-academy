FROM node:24-alpine AS web
WORKDIR /web
COPY frontend/package.json frontend/package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY frontend/ ./
ARG REACT_APP_STRIPE_PUBLIC_KEY=""
ENV CI=false \
    GENERATE_SOURCEMAP=false \
    REACT_APP_API_URL=/api \
    REACT_APP_STRIPE_PUBLIC_KEY=$REACT_APP_STRIPE_PUBLIC_KEY
RUN npm run build

FROM node:24-alpine AS blog
WORKDIR /blog
COPY blog/package.json blog/package-lock.json ./
RUN npm ci --omit=dev --no-audit --no-fund
COPY blog/ ./
COPY landing/claude-code/index.html /landing/claude-code/index.html
RUN npm run build

FROM node:24-alpine AS api
WORKDIR /api
COPY backend/package.json backend/package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY backend/ ./
RUN npx tsc -p . && npm prune --omit=dev

FROM node:24-alpine
ENV NODE_ENV=production PORT=8080
WORKDIR /app
COPY --from=api /api/package.json ./
COPY --from=api /api/node_modules ./node_modules
COPY --from=api /api/dist ./dist
COPY --from=web /web/build ./public
COPY landing/ ./public/
COPY --from=blog /blog/dist/ ./public/
USER node
EXPOSE 8080
CMD ["node", "dist/index.js"]
