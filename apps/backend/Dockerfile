# Stage 1: Build dependencies
FROM node:18-alpine AS builder

WORKDIR /app

COPY package*.json ./

RUN npm install --production=false

COPY . .

# Stage 2: Production image
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install --only=production

COPY --from=builder /app/src ./src

EXPOSE 4000

ENV OPENAI_API_KEY=llama-production
ENV MODEL_HOST=http://model-runner.docker.internal/engines/v1

CMD ["node", "src/server.js"]
