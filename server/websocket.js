import { WebSocketServer } from 'ws';
import { fileURLToPath } from 'node:url';
import { dirname } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));

// Создаем WebSocket сервер без привязки к порту
// Он будет присоединен к HTTP серверу Express
const wss = new WebSocketServer({ noServer: true });

// Хранилище подключенных клиентов
const clients = new Set();

// Таймер для дебаунсинга broadcast
let broadcastTimer = null;

// Функция для broadcast количества активных подключений (вкладок) с дебаунсингом
function broadcastOnlineCount() {
  if (broadcastTimer) {
    clearTimeout(broadcastTimer);
  }

  // Устанавливаем новый таймер для отложенного broadcast
  broadcastTimer = setTimeout(() => {
    const count = clients.size;
    broadcastToAll({
      type: 'users:online-count',
      payload: { count }
    });
    broadcastTimer = null;
  }, 150);
}

wss.on('connection', (ws, req) => {
  console.log('✅ New WebSocket connection');

  // Помечаем клиента как активного
  ws.isAlive = true;
  clients.add(ws);

  // Отправляем текущее количество подключений сразу новому клиенту
  ws.send(JSON.stringify({
    type: 'users:online-count',
    payload: { count: clients.size }
  }));

  // Broadcast обновленное количество всем клиентам с дебаунсом
  broadcastOnlineCount();

  // Heartbeat: отвечаем на pong
  ws.on('pong', () => {
    ws.isAlive = true;
  });

  // Обработка сообщений от клиента
  ws.on('message', (data) => {
    try {
      const message = JSON.parse(data.toString());

      // Ping/Pong для проверки соединения
      if (message.type === 'ping') {
        ws.send(JSON.stringify({ type: 'pong' }));
      }
    } catch (error) {
      console.error('Error parsing message:', error);
    }
  });

  // Обработка закрытия соединения
  ws.on('close', () => {
    clients.delete(ws);
    console.log('❌ Client disconnected');

    // Broadcast обновленное количество пользователей с дебаунсом
    broadcastOnlineCount();
  });

  // Обработка ошибок
  ws.on('error', (error) => {
    console.error('WebSocket error:', error);
  });

  // Отправляем приветственное сообщение
  ws.send(JSON.stringify({
    type: 'connection:success',
    message: 'Connected to WebSocket server'
  }));
});

// Heartbeat interval
const heartbeatInterval = setInterval(() => {
  let removedCount = 0;

  clients.forEach((ws) => {
    if (ws.isAlive === false) {
      clients.delete(ws);
      ws.terminate();
      removedCount++;
      return;
    }

    ws.isAlive = false;
    ws.ping();
  });

  // Если удалили неактивные соединения, broadcast обновленное количество
  if (removedCount > 0) {
    console.log(`Removed ${removedCount} inactive connections`);
    broadcastOnlineCount();
  }
}, 30000);

// Функция для broadcast сообщений всем подключенным клиентам
export function broadcastToAll(message) {
  const data = JSON.stringify(message);

  clients.forEach((client) => {
    if (client.readyState === 1) {
      client.send(data);
    }
  });
}

// Graceful shutdown
const shutdown = () => {
  console.log('Shutting down WebSocket server...');
  clearInterval(heartbeatInterval);

  // Очищаем таймер broadcast
  if (broadcastTimer) {
    clearTimeout(broadcastTimer);
  }

  clients.forEach((client) => {
    client.close(1000, 'Server shutting down');
  });

  wss.close(() => {
    console.log('WebSocket server closed');
    process.exit(0);
  });
};

process.on('SIGTERM', shutdown);
process.on('SIGINT', shutdown);

console.log('✅ WebSocket server initialized (will attach to HTTP server)');

export { wss, clients };
