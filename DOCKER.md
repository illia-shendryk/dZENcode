# Docker Deployment Guide

## Быстрый старт

Для запуска проекта в Docker достаточно одной команды:

```bash
npm run docker:up
```

Приложение будет доступно по адресу: http://0.0.0.0:5173

## Предварительные требования

- Docker Desktop (Windows/Mac) или Docker Engine (Linux)
- Docker Compose v3.8+

## Основные команды

### Разработка

```bash
# Сборка Docker образа
npm run docker:build

# Запуск контейнера в фоновом режиме
npm run docker:up

# Запуск контейнера с выводом логов
npm run docker:dev

# Просмотр логов
npm run docker:logs

# Перезапуск контейнера
npm run docker:restart

# Остановка контейнера
npm run docker:down
```

### Полный перезапуск

```bash
# Пересборка и перезапуск
npm run docker:rebuild
```

### Очистка

```bash
# Остановка и удаление всех данных
npm run docker:clean
```

### Доступ к контейнеру

```bash
# Подключение к shell контейнера
npm run docker:shell
```

## Конфигурация

### Переменные окружения

Отредактируйте файл `.env` для настройки приложения:

```env
# Node Environment
NODE_ENV=production

# Порт приложения
PORT=5173

# Базовый URL
BASE=/

# Имя файла базы данных SQLite
DB_NAME=myProject.db
```

### Изменение порта

Чтобы изменить порт, отредактируйте `.env`:

```env
PORT=3000
```

И перезапустите контейнер:

```bash
npm run docker:restart
```

## База данных

База данных SQLite автоматически:
- Создается при первом запуске контейнера
- Сохраняется в Docker volume `db-data`
- Персистентна между перезапусками контейнера
- Имя файла БД настраивается через переменную окружения `DB_NAME` (по умолчанию `myProject.db`)

### Изменение имени базы данных

Чтобы использовать другое имя для файла базы данных, отредактируйте `.env`:

```env
DB_NAME=myapp.db
```

И перезапустите контейнер:

```bash
npm run docker:rebuild
```

### Пересоздание базы данных

Если нужно пересоздать базу данных:

```bash
# Остановить контейнер и удалить данные
npm run docker:clean

# Запустить заново
npm run docker:up
```

### Резервное копирование базы данных

```bash
# Копирование БД из контейнера на хост
docker cp dzencode-app:/app/server/db/myProject.db ./backup-$(date +%Y%m%d-%H%M%S).db

# Или используйте переменную из .env
docker cp dzencode-app:/app/server/db/$DB_NAME ./backup-$(date +%Y%m%d-%H%M%S).db

# Восстановление БД в контейнер
docker cp ./backup.db dzencode-app:/app/server/db/myProject.db
docker restart dzencode-app
```

## Архитектура Docker

### Multi-stage Build

Dockerfile использует multi-stage build для оптимизации:

1. **base** - Базовый образ с системными зависимостями
2. **dependencies** - Установка npm зависимостей
3. **build** - Сборка приложения (client + server)
4. **production** - Финальный образ только с production зависимостями

Это значительно уменьшает размер итогового образа.

### Volumes

- `db-data` - Docker volume для хранения базы данных SQLite

### Health Check

Контейнер включает health check, который проверяет доступность приложения каждые 30 секунд.

Проверить статус:

```bash
docker ps
```

## Troubleshooting

### Контейнер не запускается

Проверьте логи:

```bash
npm run docker:logs
```

### Порт занят

Если порт 5173 уже занят, измените его в `.env`:

```env
PORT=3000
```

### База данных не создается

Подключитесь к контейнеру и проверьте:

```bash
npm run docker:shell
ls -la /app/server/db/
```

### Проблемы с правами доступа (Linux)

Если возникают проблемы с правами доступа к базе данных:

```bash
docker exec -it dzencode-app chown -R node:node /app/server/db
docker restart dzencode-app
```

## Production Deployment

### Рекомендации для продакшена

1. **Используйте volume для БД**:
   - Регулярно делайте бэкапы
   - Рассмотрите использование внешнего хранилища для volume

2. **Настройте reverse proxy** (nginx/traefik):
   ```nginx
   server {
       listen 80;
       server_name yourdomain.com;

       location / {
           proxy_pass http://0.0.0.0:5173;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
       }
   }
   ```

3. **Добавьте SSL/TLS** с помощью Let's Encrypt

4. **Мониторинг**:
   ```bash
   docker stats dzencode-app
   ```

5. **Автоматический перезапуск**:
   Контейнер настроен с `restart: unless-stopped`

## Docker Compose для нескольких сервисов

```yaml
services:
  app:
    # ... существующая конфигурация

  nginx:
    image: nginx:alpine
    ports:
      - "80:80"
    volumes:
      - ./nginx.conf:/etc/nginx/nginx.conf
    depends_on:
      - app
```

## Дополнительная информация

- [Docker Documentation](https://docs.docker.com/)
- [Docker Compose Documentation](https://docs.docker.com/compose/)
- [Node.js Docker Best Practices](https://github.com/nodejs/docker-node/blob/main/docs/BestPractices.md)
