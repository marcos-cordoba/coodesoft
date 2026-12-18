# Producción: compila el sitio y lo entrega junto con la API de reservas desde un solo proceso.
FROM node:20-slim AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build && npx tsc -p tsconfig.server.json

FROM node:20-slim
WORKDIR /app
ENV NODE_ENV=production PORT=3000 DATA_DIR=/data
COPY package*.json ./
RUN npm ci --omit=dev
COPY --from=build /app/dist ./dist
COPY --from=build /app/dist-server ./dist-server
# Las reservas se guardan acá: montá un volumen o se pierden al actualizar el contenedor
RUN mkdir /data && chown node:node /data
VOLUME /data
USER node
EXPOSE 3000
# Node ya trae fetch: no hace falta instalar curl (la imagen slim no lo incluye)
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
  CMD ["node", "-e", "fetch('http://127.0.0.1:' + (process.env.PORT || 3000) + '/api/availability').then((r) => process.exit(r.ok ? 0 : 1)).catch(() => process.exit(1))"]
CMD ["node", "dist-server/index.js"]