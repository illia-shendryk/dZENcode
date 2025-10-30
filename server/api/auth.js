import express from 'express';
import jwt from 'jsonwebtoken';
import crypto from 'crypto';
import {
  getUserByUsername,
  getUserByToken,
  createUser,
  updateUserToken,
  updateUserOnlineStatus,
} from '../../src/lib/data/storage.js';

const router = express.Router();

// Секретный ключ для JWT
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';
const TOKEN_EXPIRES_IN = '1d';

// Хеширование пароля
function hashPassword(password) {
  return crypto.createHash('sha256').update(password).digest('hex');
}

// Генерация JWT токена
function generateToken(userId, username) {
  return jwt.sign({ userId, username }, JWT_SECRET, { expiresIn: TOKEN_EXPIRES_IN });
}


// Вычисление времени истечения токена
function getTokenExpires() {
  const now = new Date();
  now.setDate(now.getDate() + 1);
  return now.toISOString();
}

// POST /api/auth/register - регистрация нового пользователя
router.post('/register', async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ error: 'Username and password are required' });
    }

    // Проверяем, существует ли уже пользователь
    const existingUser = getUserByUsername(username);
    if (existingUser) {
      return res.status(409).json({ error: 'User already exists' });
    }

    // Хешируем пароль и создаем пользователя
    const passwordHash = hashPassword(password);
    const newUser = createUser(username, passwordHash);

    res.status(201).json({
      success: true,
      user: {
        id: newUser.id,
        username: newUser.username,
      },
    });
  } catch (error) {
    console.error('Error during registration:', error);
    res.status(500).json({ error: 'Failed to register user' });
  }
});

// POST /api/auth/login - вход пользователя
router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ error: 'Username and password are required' });
    }

    // Находим пользователя
    const user = getUserByUsername(username);
    if (!user) {
      return res.status(401).json({ error: 'Invalid username or password' });
    }

    // Проверяем пароль
    const passwordHash = hashPassword(password);
    if (passwordHash !== user.passwordHash) {
      return res.status(401).json({ error: 'Invalid username or password' });
    }

    // Генерируем JWT токен
    const token = generateToken(user.id, user.username);
    const tokenExpires = getTokenExpires();

    // Сохраняем токен в базе
    updateUserToken(user.id, token, tokenExpires);
    updateUserOnlineStatus(user.id, 1);

    res.json({
      success: true,
      token,
      user: {
        id: user.id,
        username: user.username,
      },
    });
  } catch (error) {
    console.error('Error during login:', error);
    res.status(500).json({ error: 'Failed to login' });
  }
});

// POST /api/auth/verify - проверка токена
router.post('/verify', async (req, res) => {
  try {
    const { token } = req.body;

    if (!token) {
      return res.status(400).json({ error: 'Token is required' });
    }

    // Проверяем токен в базе данных
    const user = getUserByToken(token);
    if (!user) {
      return res.status(401).json({ error: 'Invalid token' });
    }

    // Проверяем срок действия токена
    if (user.tokenExpires) {
      const expiresDate = new Date(user.tokenExpires);
      if (expiresDate < new Date()) {
        // Токен истек, удаляем его
        updateUserToken(user.id, null, null);
        updateUserOnlineStatus(user.id, 0);

        return res.status(401).json({ error: 'Token expired' });
      }
    }

    // Проверяем JWT токен
    try {
      jwt.verify(token, JWT_SECRET);
    } catch (jwtError) {
      // JWT токен невалидный
      updateUserToken(user.id, null, null);
      updateUserOnlineStatus(user.id, 0);

      return res.status(401).json({ error: 'Invalid token' });
    }

    // Обновляем статус пользователя на онлайн
    updateUserOnlineStatus(user.id, 1);

    res.json({
      success: true,
      user: {
        id: user.id,
        username: user.username,
      },
    });
  } catch (error) {
    console.error('Error during token verification:', error);
    res.status(500).json({ error: 'Failed to verify token' });
  }
});

// POST /api/auth/logout - выход пользователя
router.post('/logout', async (req, res) => {
  try {
    const { token } = req.body;

    if (!token) {
      return res.status(400).json({ error: 'Token is required' });
    }

    // Находим пользователя по токену
    const user = getUserByToken(token);
    if (user) {
      // Удаляем токен из базы
      updateUserToken(user.id, null, null);
      updateUserOnlineStatus(user.id, 0);
    }

    res.json({ success: true });
  } catch (error) {
    console.error('Error during logout:', error);
    res.status(500).json({ error: 'Failed to logout' });
  }
});

export default router;
