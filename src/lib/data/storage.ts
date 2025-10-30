import type { Arrival, Product } from '@/types/Interfaces';
import { query } from '../../../server/db/database';

// Helper функции для преобразования snake_case в camelCase
function mapDbProductToProduct(dbProduct: any): Product {
  return {
    id: dbProduct.id,
    name: dbProduct.name,
    category: dbProduct.category,
    date: parseInt(dbProduct.date || Date.now().toString()),
    price: dbProduct.price,
    arrival: dbProduct.arrival || '',
    arrivalId: dbProduct.arrival_id,
  };
}

function mapDbArrivalToArrival(dbArrival: any): Arrival {
  return {
    id: dbArrival.id,
    name: dbArrival.name,
    productCount: dbArrival.product_count,
    date: parseInt(dbArrival.date || Date.now().toString()),
    total: dbArrival.total,
  };
}

// === PRODUCTS ===

export function getAllProducts(): Product[] {
  try {
    const result = query(
      'SELECT * FROM products ORDER BY id DESC'
    );
    return result.rows.map(mapDbProductToProduct);
  } catch (error) {
    console.error('Error getting all products:', error);
    throw error;
  }
}

export function getProductById(id: number): Product | undefined {
  try {
    const result = query(
      'SELECT * FROM products WHERE id = ?',
      [id]
    );
    return result.rows[0] ? mapDbProductToProduct(result.rows[0]) : undefined;
  } catch (error) {
    console.error('Error getting product by id:', error);
    throw error;
  }
}

export function createProduct(product: Omit<Product, 'id'>): Product {
  try {
    const result = query(
      `INSERT INTO products (
        name, category, date, price, arrival, arrival_id
      ) VALUES (?, ?, ?, ?, ?, ?)
      RETURNING *`,
      [
        product.name,
        product.category,
        product.date.toString(),
        product.price,
        product.arrival,
        product.arrivalId,
      ]
    );
    return mapDbProductToProduct(result.rows[0]);
  } catch (error) {
    console.error('Error creating product:', error);
    throw error;
  }
}

export function updateProduct(
  id: number,
  updates: Partial<Product>
): Product | null {
  try {
    const fields: string[] = [];
    const values: any[] = [];

    if (updates.name !== undefined) {
      fields.push(`name = ?`);
      values.push(updates.name);
    }
    if (updates.category !== undefined) {
      fields.push(`category = ?`);
      values.push(updates.category);
    }
    if (updates.date !== undefined) {
      fields.push(`date = ?`);
      values.push(updates.date.toString());
    }
    if (updates.price !== undefined) {
      fields.push(`price = ?`);
      values.push(updates.price);
    }
    if (updates.arrival !== undefined) {
      fields.push(`arrival = ?`);
      values.push(updates.arrival);
    }
    if (updates.arrivalId !== undefined) {
      fields.push(`arrival_id = ?`);
      values.push(updates.arrivalId);
    }

    if (fields.length === 0) {
      return null;
    }

    values.push(id);
    const result = query(
      `UPDATE products SET ${fields.join(', ')} WHERE id = ? RETURNING *`,
      values
    );

    return result.rows[0] ? mapDbProductToProduct(result.rows[0]) : null;
  } catch (error) {
    console.error('Error updating product:', error);
    throw error;
  }
}

export function deleteProduct(id: number): { success: boolean; arrivalId: number | null } {
  try {
    // Получаем arrival_id перед удалением
    const productResult = query('SELECT arrival_id FROM products WHERE id = ?', [id]);
    const arrivalId = productResult.rows[0]?.arrival_id || null;

    // Удаляем продукт (триггеры автоматически пересчитают total и productCount)
    const result = query('DELETE FROM products WHERE id = ?', [id]);

    return {
      success: (result.rowCount ?? 0) > 0,
      arrivalId: arrivalId
    };
  } catch (error) {
    console.error('Error deleting product:', error);
    throw error;
  }
}

// === ARRIVALS ===

export function getAllArrivals(): Arrival[] {
  try {
    const result = query(
      'SELECT * FROM arrivals ORDER BY id DESC'
    );
    return result.rows.map(mapDbArrivalToArrival);
  } catch (error) {
    console.error('Error getting all arrivals:', error);
    throw error;
  }
}

export function getArrivalById(id: number): Arrival | undefined {
  try {
    const result = query(
      'SELECT * FROM arrivals WHERE id = ?',
      [id]
    );
    return result.rows[0] ? mapDbArrivalToArrival(result.rows[0]) : undefined;
  } catch (error) {
    console.error('Error getting arrival by id:', error);
    throw error;
  }
}

export function createArrival(arrival: Omit<Arrival, 'id' | 'productCount'>): Arrival {
  try {
    const result = query(
      `INSERT INTO arrivals (name, product_count, date, total)
       VALUES (?, ?, ?, ?)
       RETURNING *`,
      [
        arrival.name,
        0,
        arrival.date.toString(),
        arrival.total,
      ]
    );
    return mapDbArrivalToArrival(result.rows[0]);
  } catch (error) {
    console.error('Error creating arrival:', error);
    throw error;
  }
}

export function updateArrival(
  id: number,
  updates: Partial<Arrival>
): Arrival | null {
  try {
    const fields: string[] = [];
    const values: any[] = [];

    if (updates.name !== undefined) {
      fields.push(`name = ?`);
      values.push(updates.name);
    }
    if (updates.productCount !== undefined) {
      fields.push(`product_count = ?`);
      values.push(updates.productCount);
    }
    if (updates.date !== undefined) {
      fields.push(`date = ?`);
      values.push(updates.date.toString());
    }
    if (updates.total !== undefined) {
      fields.push(`total = ?`);
      values.push(updates.total);
    }

    if (fields.length === 0) {
      return null;
    }

    values.push(id);
    const result = query(
      `UPDATE arrivals SET ${fields.join(', ')} WHERE id = ? RETURNING *`,
      values
    );

    return result.rows[0] ? mapDbArrivalToArrival(result.rows[0]) : null;
  } catch (error) {
    console.error('Error updating arrival:', error);
    throw error;
  }
}

export function deleteArrival(id: number): { success: boolean; deletedProductIds: number[] } {
  try {
    // Получаем все product ids перед удалением (для cascade delete broadcast)
    const productsResult = query('SELECT id FROM products WHERE arrival_id = ?', [id]);
    const deletedProductIds = productsResult.rows.map((row: any) => row.id);

    // Удаляем arrival (CASCADE автоматически удалит все связанные products)
    const result = query('DELETE FROM arrivals WHERE id = ?', [id]);

    return {
      success: (result.rowCount ?? 0) > 0,
      deletedProductIds: deletedProductIds
    };
  } catch (error) {
    console.error('Error deleting arrival:', error);
    throw error;
  }
}

// === ДОПОЛНИТЕЛЬНЫЕ ФУНКЦИИ ===

/**
 * Получить все продукты для конкретного прихода
 */
export function getProductsByArrivalId(arrivalId: number): Product[] {
  try {
    const result = query(
      'SELECT * FROM products WHERE arrival_id = ? ORDER BY id DESC',
      [arrivalId]
    );
    return result.rows.map(mapDbProductToProduct);
  } catch (error) {
    console.error('Error getting products by arrival id:', error);
    throw error;
  }
}

/**
 * Получить продукты по категории
 */
export function getProductsByCategory(category: string): Product[] {
  try {
    const result = query(
      'SELECT * FROM products WHERE category = ? ORDER BY id DESC',
      [category]
    );
    return result.rows.map(mapDbProductToProduct);
  } catch (error) {
    console.error('Error getting products by category:', error);
    throw error;
  }
}

// === USERS ===

export interface User {
  id: number;
  username: string;
  passwordHash: string;
  token?: string;
  tokenExpires?: string;
  isOnline: number;
  createdAt: string;
  updatedAt: string;
}

function mapDbUserToUser(dbUser: any): User {
  return {
    id: dbUser.id,
    username: dbUser.username,
    passwordHash: dbUser.password_hash,
    token: dbUser.token,
    tokenExpires: dbUser.token_expires,
    isOnline: dbUser.is_online,
    createdAt: dbUser.created_at,
    updatedAt: dbUser.updated_at,
  };
}

export function getUserByUsername(username: string): User | undefined {
  try {
    const result = query(
      'SELECT * FROM users WHERE username = ?',
      [username]
    );
    return result.rows[0] ? mapDbUserToUser(result.rows[0]) : undefined;
  } catch (error) {
    console.error('Error getting user by username:', error);
    throw error;
  }
}

export function getUserByToken(token: string): User | undefined {
  try {
    const result = query(
      'SELECT * FROM users WHERE token = ?',
      [token]
    );
    return result.rows[0] ? mapDbUserToUser(result.rows[0]) : undefined;
  } catch (error) {
    console.error('Error getting user by token:', error);
    throw error;
  }
}

export function createUser(username: string, passwordHash: string): User {
  try {
    const result = query(
      'INSERT INTO users (username, password_hash) VALUES (?, ?) RETURNING *',
      [username, passwordHash]
    );
    return mapDbUserToUser(result.rows[0]);
  } catch (error) {
    console.error('Error creating user:', error);
    throw error;
  }
}

export function updateUserToken(userId: number, token: string | null, tokenExpires: string | null): User | null {
  try {
    const result = query(
      'UPDATE users SET token = ?, token_expires = ? WHERE id = ? RETURNING *',
      [token, tokenExpires, userId]
    );
    return result.rows[0] ? mapDbUserToUser(result.rows[0]) : null;
  } catch (error) {
    console.error('Error updating user token:', error);
    throw error;
  }
}

export function updateUserOnlineStatus(userId: number, isOnline: number): void {
  try {
    query(
      'UPDATE users SET is_online = ? WHERE id = ?',
      [isOnline, userId]
    );
  } catch (error) {
    console.error('Error updating user online status:', error);
    throw error;
  }
}