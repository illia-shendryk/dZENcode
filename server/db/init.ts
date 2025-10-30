import dotenv from 'dotenv';
import { initializeDatabase, testConnection, closePool } from './database';

// Загружаем переменные окружения из .env файла
dotenv.config();

// Скрипт для инициализации базы данных
// Запуск: npm run db:init
function init() {
  try {
    console.log('🚀 Starting database initialization...');

    // Проверяем подключение
    const isConnected = testConnection();
    if (!isConnected) {
      throw new Error('Failed to connect to database');
    }

    // Инициализируем схему
    initializeDatabase();

    console.log('✅ Database initialization completed successfully!');
    console.log('');
    console.log('Next steps:');
    console.log('1. Start your application: npm run dev');
    console.log('2. The database is ready to use!');
    console.log('3. Database file location: server/db/myProject.db');

    closePool();
    process.exit(0);
  } catch (error) {
    console.error('❌ Database initialization failed:', error);
    closePool();
    process.exit(1);
  }
}

init();
