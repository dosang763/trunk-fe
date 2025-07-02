# Build stage
FROM node:20-alpine AS builder
WORKDIR /app

# Copy package files first to leverage Docker cache
COPY package*.json ./
RUN npm i -f

# Copy rest of the code
COPY . .
RUN npm run build

# Production stage
FROM node:20-alpine
WORKDIR /app

# Copy built assets from builder stage
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/.env ./.env
COPY --from=builder /app/public ./public
# COPY --from=builder /app/package.json ./package.json
COPY package*.json ./ 
COPY next.config.ts ./
COPY next-env.d.ts ./
COPY postcss.config.mjs ./
COPY tsconfig.json ./

EXPOSE 3030

# Use non-root user for better security
USER node

CMD ["npm", "run", "start"]