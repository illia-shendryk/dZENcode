-- Схема базы данных для управления товарами и приходами (SQLite)

-- Создание таблицы arrivals (приходы)
CREATE TABLE IF NOT EXISTS arrivals (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    product_count INTEGER DEFAULT 0,
    date TEXT,
    total REAL,
    created_at TEXT DEFAULT (datetime('now')),
    updated_at TEXT DEFAULT (datetime('now'))
);

-- Создание таблицы products (товары)
CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    category TEXT NOT NULL,
    date TEXT,
    price REAL,
    arrival TEXT,
    arrival_id INTEGER,
    created_at TEXT DEFAULT (datetime('now')),
    updated_at TEXT DEFAULT (datetime('now')),
    FOREIGN KEY (arrival_id) REFERENCES arrivals(id) ON DELETE CASCADE
);

-- Триггер для автоматического обновления updated_at в arrivals
CREATE TRIGGER IF NOT EXISTS arrivals_updated_at_trigger
AFTER UPDATE ON arrivals
FOR EACH ROW
BEGIN
    UPDATE arrivals SET updated_at = datetime('now') WHERE id = NEW.id;
END;

-- Триггер для автоматического обновления updated_at в products
CREATE TRIGGER IF NOT EXISTS products_updated_at_trigger
AFTER UPDATE ON products
FOR EACH ROW
BEGIN
    UPDATE products SET updated_at = datetime('now') WHERE id = NEW.id;
END;

-- Триггер для автоматического обновления product_count при вставке продукта
CREATE TRIGGER IF NOT EXISTS products_insert_count_trigger
AFTER INSERT ON products
FOR EACH ROW
WHEN NEW.arrival_id IS NOT NULL
BEGIN
    UPDATE arrivals
    SET product_count = (SELECT COUNT(*) FROM products WHERE arrival_id = NEW.arrival_id)
    WHERE id = NEW.arrival_id;
END;

-- Триггер для автоматического обновления product_count при удалении продукта
CREATE TRIGGER IF NOT EXISTS products_delete_count_trigger
AFTER DELETE ON products
FOR EACH ROW
WHEN OLD.arrival_id IS NOT NULL
BEGIN
    UPDATE arrivals
    SET product_count = (SELECT COUNT(*) FROM products WHERE arrival_id = OLD.arrival_id)
    WHERE id = OLD.arrival_id;
END;

-- Триггер для автоматического обновления product_count при изменении arrival_id
CREATE TRIGGER IF NOT EXISTS products_update_count_trigger
AFTER UPDATE OF arrival_id ON products
FOR EACH ROW
WHEN OLD.arrival_id IS NOT NEW.arrival_id
BEGIN
    -- Обновляем счетчик старого прихода
    UPDATE arrivals
    SET product_count = (SELECT COUNT(*) FROM products WHERE arrival_id = OLD.arrival_id)
    WHERE id = OLD.arrival_id AND OLD.arrival_id IS NOT NULL;

    -- Обновляем счетчик нового прихода
    UPDATE arrivals
    SET product_count = (SELECT COUNT(*) FROM products WHERE arrival_id = NEW.arrival_id)
    WHERE id = NEW.arrival_id AND NEW.arrival_id IS NOT NULL;
END;

-- Триггер для пересчёта total при добавлении продукта
CREATE TRIGGER IF NOT EXISTS products_insert_total_trigger
AFTER INSERT ON products
WHEN NEW.arrival_id IS NOT NULL
BEGIN
    UPDATE arrivals
    SET total = (
        SELECT COALESCE(SUM(price), 0)
        FROM products
        WHERE arrival_id = NEW.arrival_id
    )
    WHERE id = NEW.arrival_id;
END;

-- Триггер для пересчёта total при удалении продукта
CREATE TRIGGER IF NOT EXISTS products_delete_total_trigger
AFTER DELETE ON products
WHEN OLD.arrival_id IS NOT NULL
BEGIN
    UPDATE arrivals
    SET total = (
        SELECT COALESCE(SUM(price), 0)
        FROM products
        WHERE arrival_id = OLD.arrival_id
    )
    WHERE id = OLD.arrival_id;
END;

-- Триггер для пересчёта total при изменении arrival_id или price
CREATE TRIGGER IF NOT EXISTS products_update_total_trigger
AFTER UPDATE OF arrival_id, price ON products
FOR EACH ROW
BEGIN
    -- Пересчёт total для старого прихода (если товар был перемещён)
    UPDATE arrivals
    SET total = (
        SELECT COALESCE(SUM(price), 0)
        FROM products
        WHERE arrival_id = OLD.arrival_id
    )
    WHERE id = OLD.arrival_id AND OLD.arrival_id IS NOT NULL;

    -- Пересчёт total для нового прихода (если товар добавлен в новый приход или изменилась цена)
    UPDATE arrivals
    SET total = (
        SELECT COALESCE(SUM(price), 0)
        FROM products
        WHERE arrival_id = NEW.arrival_id
    )
    WHERE id = NEW.arrival_id AND NEW.arrival_id IS NOT NULL;
END;

-- Создание таблицы users (пользователи)
CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT NOT NULL UNIQUE,
    password_hash TEXT NOT NULL,
    token TEXT,
    token_expires TEXT,
    is_online INTEGER DEFAULT 0,
    created_at TEXT DEFAULT (datetime('now')),
    updated_at TEXT DEFAULT (datetime('now'))
);

-- Триггер для автоматического обновления updated_at в users
CREATE TRIGGER IF NOT EXISTS users_updated_at_trigger
AFTER UPDATE ON users
FOR EACH ROW
BEGIN
    UPDATE users SET updated_at = datetime('now') WHERE id = NEW.id;
END;
