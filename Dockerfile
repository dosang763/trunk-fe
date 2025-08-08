# Build stage
FROM node:20-alpine AS builder
WORKDIR /app

# Add build argument for environment
ARG BUILD_ENV=dev
# Copy package files first to leverage Docker cache
COPY package*.json ./
RUN npm i -f


# Copy rest of the code
COPY . .
# Copy environment file based on build arg
COPY .env.${BUILD_ENV} ./.env
RUN npm run build

# Production stage
FROM node:20-alpine
WORKDIR /app


# Add build argument for environment
ARG BUILD_ENV=dev
# Copy built assets from builder stage
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/.env.${BUILD_ENV} ./.env.${BUILD_ENV}
COPY --from=builder /app/public ./public
COPY package*.json ./
COPY next.config.ts ./
COPY postcss.config.mjs ./
COPY tsconfig.json ./
EXPOSE 3030

# Use non-root user for better security
USER node
CMD ["npm", "run", "start"]