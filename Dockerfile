# Multi-stage build для оптимизации размера образа

# Этап 1: Базовый образ с зависимостями
FROM node:20-alpine AS base

# Установка необходимых системных зависимостей для better-sqlite3
RUN apk add --no-cache python3 make g++ sqlite

WORKDIR /app

# Копируем package files
COPY package*.json ./

# Этап 2: Установка зависимостей
FROM base AS dependencies

# Устанавливаем все зависимости (включая dev)
RUN npm ci

# Этап 3: Сборка приложения
FROM dependencies AS build

# Аргументы сборки для Vite переменных окружения
# ВАЖНО: VITE_WS_URL не устанавливается, чтобы клиент автоматически
# определял правильный протокол (ws:// для http://, wss:// для https://)
# Для локального Docker используйте docker-compose.yml с build args
ARG VITE_WS_URL
ENV VITE_WS_URL=$VITE_WS_URL

# Копируем исходный код
COPY . .

# Собираем приложение
RUN npm run build

# Этап 4: Production образ
FROM node:20-alpine AS production

# Установка runtime зависимостей для better-sqlite3 и bash
RUN apk add --no-cache sqlite bash

WORKDIR /app

# Копируем package files
COPY package*.json ./

# Устанавливаем production зависимости (включая tsx)
RUN npm ci --omit=dev

# Копируем собранное приложение из build stage
COPY --from=build /app/dist ./dist
COPY --from=build /app/server ./server
COPY --from=build /app/server.js ./server.js
COPY --from=build /app/src ./src
COPY --from=build /app/index.html ./index.html

# Создаём директорию для базы данных
RUN mkdir -p /app/server/db

# Копируем entrypoint скрипт и конвертируем окончания строк
COPY docker-entrypoint.sh /usr/local/bin/docker-entrypoint.sh
RUN chmod +x /usr/local/bin/docker-entrypoint.sh && \
  sed -i 's/\r$//' /usr/local/bin/docker-entrypoint.sh

# Exposing порты (HTTP и WebSocket работают на одном порту)
EXPOSE 5173

# Переменные окружения по умолчанию
ENV NODE_ENV=production
ENV PORT=5173
ENV DB_NAME=myProject.db
ENV DB_PATH=/app/server/db/myProject.db

# Health check
HEALTHCHECK --interval=30s --timeout=3s --start-period=40s --retries=3 \
  CMD node -e "require('http').get('http://0.0.0.0:5173', (r) => {process.exit(r.statusCode === 200 ? 0 : 1)})"

# Используем entrypoint для инициализации БД
ENTRYPOINT ["/usr/local/bin/docker-entrypoint.sh"]
CMD ["npm", "start"]
