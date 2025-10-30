#!/bin/bash
set -e

echo "🚀 Starting dZENcode application..."

# Получаем имя БД из переменной окружения или используем значение по умолчанию
DB_NAME="${DB_NAME:-myProject.db}"
DB_FILE="/app/server/db/${DB_NAME}"

echo "📊 Database name: ${DB_NAME}"
echo "📁 Database path: ${DB_FILE}"

# Проверяем, существует ли файл базы данных
if [ ! -f "$DB_FILE" ]; then
    echo "📦 Database file not found. Initializing database..."
    npx tsx server/db/init.ts
    echo "✅ Database initialized successfully!"
else
    echo "✅ Database file found. Skipping initialization."
fi

# Запускаем переданную команду (CMD из Dockerfile)
echo "🚀 Starting application server..."
exec "$@"
