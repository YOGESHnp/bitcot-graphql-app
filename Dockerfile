# Stage 1: Build the application & install production dependencies
FROM node:24-alpine AS builder

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY tsconfig.json ./
COPY src/ ./src/
RUN npm run build

# Prune devDependencies so only production node_modules remain
RUN npm prune --omit=dev


# Stage 2: Distroless production runtime (no busybox, no shell, minimal CVEs)
FROM gcr.io/distroless/nodejs24-debian12:nonroot

WORKDIR /app

ENV NODE_ENV=production
ENV PORT=4000

COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/package.json ./package.json

EXPOSE 4000

CMD ["dist/index.js"]
