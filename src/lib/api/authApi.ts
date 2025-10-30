import axios from 'axios';

const API_BASE_URL = '/api/auth';

export interface LoginResponse {
  success: boolean;
  token: string;
  user: {
    id: number;
    username: string;
  };
}

export interface RegisterResponse {
  success: boolean;
  user: {
    id: number;
    username: string;
  };
}

export interface VerifyResponse {
  success: boolean;
  user: {
    id: number;
    username: string;
  };
}

export interface LogoutResponse {
  success: boolean;
}

export interface OnlineUsersResponse {
  count: number;
}

/**
 * Регистрация нового пользователя
 */
export async function register(username: string, password: string): Promise<RegisterResponse> {
  const response = await axios.post<RegisterResponse>(`${API_BASE_URL}/register`, {
    username,
    password,
  });
  return response.data;
}

/**
 * Вход пользователя
 */
export async function login(username: string, password: string): Promise<LoginResponse> {
  const response = await axios.post<LoginResponse>(`${API_BASE_URL}/login`, {
    username,
    password,
  });
  return response.data;
}

/**
 * Проверка токена
 */
export async function verifyToken(token: string): Promise<VerifyResponse> {
  const response = await axios.post<VerifyResponse>(`${API_BASE_URL}/verify`, {
    token,
  });
  return response.data;
}

/**
 * Выход пользователя
 */
export async function logout(token: string): Promise<LogoutResponse> {
  const response = await axios.post<LogoutResponse>(`${API_BASE_URL}/logout`, {
    token,
  });
  return response.data;
}
