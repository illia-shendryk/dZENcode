import { configureStore, combineReducers } from '@reduxjs/toolkit';
import productsReducer from './slices/productsSlice';
import arrivalsReducer from './slices/arrivalsSlice';
import uiReducer from './slices/uiSlice';
import { wsMiddleware } from './middleware/wsMiddleware';

// Комбинируем все редьюсеры
const rootReducer = combineReducers({
  products: productsReducer,
  arrivals: arrivalsReducer,
  ui: uiReducer,
});

// Тип корневого состояния
export type RootState = ReturnType<typeof rootReducer>;

// Функция для создания store (для SSR нужно создавать новый store на каждый запрос)
export function makeStore(preloadedState?: Partial<RootState>, enableWs: boolean = true) {
  const middleware = (getDefaultMiddleware: any) => {
    const defaultMiddleware = getDefaultMiddleware({
      serializableCheck: {
        // Игнорируем проверку на сериализуемость для WebSocket middleware
        ignoredActions: ['ws/connect', 'ws/disconnect'],
      },
    });

    // Добавляем WebSocket middleware только на клиенте
    if (enableWs && typeof window !== 'undefined') {
      return defaultMiddleware.concat(wsMiddleware);
    }

    return defaultMiddleware;
  };

  return configureStore({
    reducer: rootReducer,
    preloadedState,
    middleware,
  });
}

// Создаем дефолтный store для клиента
export const store = configureStore({
  reducer: {
    products: productsReducer,
  },
})

export type AppStore = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
