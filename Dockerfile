# Stage 1: Build the application
FROM node:24-alpine AS builder

WORKDIR /app

# Install dependencies required for compilation
COPY package*.json ./
RUN npm ci

# Copy TypeScript configuration and source code
COPY tsconfig.json ./
COPY src/ ./src/

# Compile TypeScript into JavaScript
RUN npm run build


# Stage 2: Production runtime
FROM node:24-alpine AS production

WORKDIR /app

ENV NODE_ENV=production
ENV PORT=4000

# Patch Alpine OS vulnerabilities
RUN apk upgrade --no-cache

# Install only production dependencies, then remove npm/npx to eliminate base-image CVEs
COPY package*.json ./
RUN npm ci --omit=dev && \
    npm cache clean --force && \
    rm -rf /usr/local/lib/node_modules/npm /usr/local/bin/npm /usr/local/bin/npx

# Copy compiled application from builder
COPY --from=builder /app/dist ./dist

# Run as non-root user
USER node

EXPOSE 4000

CMD ["node", "dist/index.js"]
