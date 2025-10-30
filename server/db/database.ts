import Database from 'better-sqlite3';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// В production ищем database в server/db относительно проекта, а не относительно dist/
const DB_NAME = process.env.DB_NAME || 'myProject.db';
const DB_DIR = process.env.DB_PATH
  ? path.dirname(process.env.DB_PATH)
  : path.join(process.cwd(), 'server', 'db');
const DB_PATH = process.env.DB_PATH || path.join(DB_DIR, DB_NAME);

// Создаем экземпляр базы данных
const db = new Database(DB_PATH, { verbose: console.log });

// Включаем поддержку внешних ключей
db.pragma('foreign_keys = ON');

// Интерфейс для результата запроса
export interface QueryResult<T = any> {
  rows: T[];
  rowCount: number;
}

// Выполнить SQL запрос
export function query<T = any>(
  text: string,
  params?: any[]
): QueryResult<T> {
  const start = Date.now();
  try {
    // Если это SELECT запрос
    if (text.trim().toUpperCase().startsWith('SELECT')) {
      const stmt = db.prepare(text);
      const rows = params ? stmt.all(...params) : stmt.all();
      const duration = Date.now() - start;
      console.log('Executed query', { text, duration, rows: rows.length });
      return {
        rows: rows as T[],
        rowCount: rows.length,
      };
    }

    // Если это INSERT, UPDATE, DELETE
    const stmt = db.prepare(text);
    const info = params ? stmt.run(...params) : stmt.run();
    const duration = Date.now() - start;

    // Для INSERT с RETURNING * получаем последнюю вставленную запись
    if (text.includes('RETURNING')) {
      const tableName = extractTableName(text);
      const selectStmt = db.prepare(`SELECT * FROM ${tableName} WHERE rowid = ?`);
      const row = selectStmt.get(info.lastInsertRowid);
      console.log('Executed query', { text, duration, rows: 1 });
      return {
        rows: row ? [row as T] : [],
        rowCount: 1,
      };
    }

    console.log('Executed query', { text, duration, rows: info.changes });
    return {
      rows: [],
      rowCount: info.changes,
    };
  } catch (error) {
    console.error('Database query error:', error);
    throw error;
  }
}

// Извлечь имя таблицы из SQL запроса
function extractTableName(sql: string): string {
  const match = sql.match(/INSERT INTO\s+(\w+)/i) || sql.match(/UPDATE\s+(\w+)/i);
  return match ? match[1] : '';
}

// Инициализация базы данных из schema.sql
export function initializeDatabase(): void {
  try {
    console.log('Initializing database...');

    const schemaPath = path.join(__dirname, 'schema.sql');
    const schema = fs.readFileSync(schemaPath, 'utf-8');
    db.exec(schema);

    console.log('✅ Database initialized successfully');
  } catch (error) {
    console.error('❌ Failed to initialize database:', error);
    throw error;
  }
}

// Проверка подключения к базе данных
export function testConnection(): boolean {
  try {
    const result = db.prepare("SELECT datetime('now') as now").get();
    console.log('✅ Database connection successful:', result);
    return true;
  } catch (error) {
    console.error('❌ Database connection failed:', error);
    return false;
  }
}

// Закрыть соединение с базой данных
export function closePool(): void {
  db.close();
  console.log('Database connection closed');
}

// Транзакция
export function transaction<T>(callback: () => T): T {
  const trx = db.transaction(callback);
  return trx();
}

// Получить экземпляр базы данных напрямую
export function getDatabase(): Database.Database {
  return db;
}

export default db;
