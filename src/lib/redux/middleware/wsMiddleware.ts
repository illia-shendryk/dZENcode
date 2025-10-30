import type { Middleware } from '@reduxjs/toolkit';
import { setWsConnected, setWsError, setOnlineUsersCount } from '../slices/uiSlice';
import { setProducts, addProduct, updateProductLocal, removeProduct } from '../slices/productsSlice';
import { setArrivals, addArrival, updateArrivalLocal, removeArrival } from '../slices/arrivalsSlice';

let ws: WebSocket | null = null;
let reconnectAttempts = 0;
const MAX_RECONNECT_ATTEMPTS = 10;
const BASE_RECONNECT_DELAY = 1000;
let reconnectTimeout: ReturnType<typeof setTimeout> | null = null;
let pingInterval: ReturnType<typeof setTimeout> | null = null;

// WebSocket middleware для Redux
export const wsMiddleware: Middleware = (store) => {
  const connect = () => {
    // Получаем URL из переменных окружения или автоматически определяем
    let wsUrl = import.meta.env.VITE_WS_URL;

    // Если URL не задан, автоматически определяем на основе текущей страницы
    if (!wsUrl && typeof window !== 'undefined') {
      const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
      const host = window.location.host;
      wsUrl = `${protocol}//${host}`;
    }

    if (!wsUrl) {
      console.error('❌ WebSocket URL not configured');
      return;
    }

    console.log(`🔌 Connecting to WebSocket: ${wsUrl}`);

    try {
      ws = new WebSocket(wsUrl);

      ws.onopen = () => {
        console.log('✅ WebSocket connected');
        store.dispatch(setWsConnected(true));
        store.dispatch(setWsError(null));
        reconnectAttempts = 0;

        // Запускаем heartbeat ping каждые 30 секунд
        if (pingInterval) {
          clearInterval(pingInterval);
        }
        pingInterval = setInterval(() => {
          if (ws?.readyState === WebSocket.OPEN) {
            ws.send(JSON.stringify({ type: 'ping' }));
          }
        }, 30000);
      };

      ws.onmessage = (event) => {
        try {
          const message = JSON.parse(event.data);

          switch (message.type) {
            case 'connection:success':
              console.log('📡', message.message);
              break;

            case 'products:update':
              // Полное обновление списка продуктов
              store.dispatch(setProducts(message.payload.products));
              break;

            case 'product:created':
              // Добавить новый продукт
              store.dispatch(addProduct(message.payload.product));
              break;

            case 'product:updated':
              // Обновить существующий продукт
              store.dispatch(updateProductLocal(message.payload.product));
              break;

            case 'product:deleted':
              // Удалить продукт
              store.dispatch(removeProduct(message.payload.id));
              break;

            case 'arrivals:update':
              // Полное обновление списка приходов
              store.dispatch(setArrivals(message.payload.arrivals));
              break;

            case 'arrival:created':
              // Добавить новый приход
              store.dispatch(addArrival(message.payload.arrival));
              break;

            case 'arrival:updated':
              // Обновить существующий приход
              store.dispatch(updateArrivalLocal(message.payload.arrival));
              break;

            case 'arrival:deleted':
              // Удалить приход
              store.dispatch(removeArrival(message.payload.id));
              break;

            case 'users:online-count':
              // Обновление количества онлайн пользователей
              store.dispatch(setOnlineUsersCount(message.payload.count));
              break;

            case 'pong':
              // Ответ на ping - соединение активно
              break;

            default:
              console.log('Unknown message type:', message.type);
          }
        } catch (error) {
          console.error('Error parsing WebSocket message:', error);
        }
      };

      ws.onerror = (error) => {
        console.error('❌ WebSocket error:', error);
        store.dispatch(setWsError('WebSocket connection error'));
      };

      ws.onclose = () => {
        console.log('❌ WebSocket disconnected');
        store.dispatch(setWsConnected(false));
        ws = null;

        // Очищаем ping interval
        if (pingInterval) {
          clearInterval(pingInterval);
          pingInterval = null;
        }

        // Reconnect с exponential backoff
        if (reconnectAttempts < MAX_RECONNECT_ATTEMPTS) {
          const delay = Math.min(
            BASE_RECONNECT_DELAY * Math.pow(2, reconnectAttempts),
            30000
          );
          reconnectAttempts++;

          console.log(`🔄 Reconnecting in ${delay}ms (attempt ${reconnectAttempts}/${MAX_RECONNECT_ATTEMPTS})...`);

          reconnectTimeout = setTimeout(() => {
            connect();
          }, delay);
        } else {
          console.error('❌ Max reconnection attempts reached');
          store.dispatch(setWsError('Failed to connect to WebSocket after multiple attempts'));
        }
      };
    } catch (error) {
      console.error('Failed to create WebSocket:', error);
      store.dispatch(setWsError('Failed to create WebSocket connection'));
    }
  };

  const disconnect = () => {
    if (reconnectTimeout) {
      clearTimeout(reconnectTimeout);
      reconnectTimeout = null;
    }

    if (pingInterval) {
      clearInterval(pingInterval);
      pingInterval = null;
    }

    if (ws) {
      ws.close();
      ws = null;
    }

    reconnectAttempts = 0;
  };

  // Подключаемся автоматически при инициализации
  connect();

  return (next) => (action) => {
    // Можно добавить дополнительные действия, если нужно
    // Например, переподключение по требованию

    return next(action);
  };
};
