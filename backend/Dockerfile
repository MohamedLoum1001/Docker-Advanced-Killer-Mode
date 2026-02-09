# Étape de build
FROM node:20-slim AS builder
WORKDIR /app
COPY package*.json ./
RUN npm install --production
COPY . .

# Étape finale
FROM node:20-slim
WORKDIR /app
COPY --from=builder /app /app
RUN useradd -m appuser
USER appuser
EXPOSE 5000

# Lancer le backend
CMD ["node", "src/index.js"]
