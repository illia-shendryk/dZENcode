import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';
import dotenv from 'dotenv';

// Загружаем переменные окружения из .env файла
dotenv.config();

const __dirname = dirname(fileURLToPath(import.meta.url));

console.log('🚀 Starting servers...');

// Сначала импортируем и запускаем WebSocket сервер
import('./websocket.js').then((wsModule) => {
  console.log('✅ WebSocket server module loaded');

  // Затем импортируем Express сервер
  import('../server.js').then((serverModule) => {
    console.log('✅ Express server module loaded');

    // Подключаем broadcast функцию к Express серверу
    if (serverModule.setBroadcastFunction && wsModule.broadcastToAll) {
      serverModule.setBroadcastFunction(wsModule.broadcastToAll);
    }

    // Подключаем WebSocket к HTTP серверу
    if (serverModule.server && wsModule.wss) {
      serverModule.server.on('upgrade', (request, socket, head) => {
        wsModule.wss.handleUpgrade(request, socket, head, (ws) => {
          wsModule.wss.emit('connection', ws, request);
        });
      });
      console.log('✅ WebSocket attached to HTTP server');
    }
  }).catch((error) => {
    console.error('❌ Failed to start Express server:', error);
    process.exit(1);
  });
}).catch((error) => {
  console.error('❌ Failed to start WebSocket server:', error);
  process.exit(1);
});
