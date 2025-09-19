FROM node:18-alpine

# Instalar dependencias del sistema
RUN apk add --no-cache curl

# Crear directorio de la aplicación
WORKDIR /app

# Copiar package.json y package-lock.json
COPY package*.json ./

# Instalar dependencias
RUN npm ci --only=production

# Copiar código fuente
COPY src/ ./src/
COPY .env ./

# Exponer puerto
EXPOSE 7000

# Health check
HEALTHCHECK --interval=30s --timeout=10s --start-period=5s --retries=3 \
  CMD curl -f http://localhost:7000/health || exit 1

# Comando para iniciar la aplicación
CMD ["npm", "start"]
