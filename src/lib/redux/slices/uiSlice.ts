import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

// Интерфейс состояния UI
interface UiState {
  wsConnected: boolean;
  wsError: string | null;
  onlineUsersCount?: number;
}

// Начальное состояние
const initialState: UiState = {
  wsConnected: false,
  wsError: null,
  onlineUsersCount: 0,
};

// Slice для управления UI состоянием
const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    // Установить статус WebSocket подключения
    setWsConnected: (state, action: PayloadAction<boolean>) => {
      state.wsConnected = action.payload;
      if (action.payload) {
        state.wsError = null;
      }
    },
    // Установить ошибку WebSocket
    setWsError: (state, action: PayloadAction<string | null>) => {
      state.wsError = action.payload;
    },
    // Установить количество онлайн пользователей
    setOnlineUsersCount: (state, action: PayloadAction<number>) => {
      state.onlineUsersCount = action.payload;
    },
  },
});

export const { setWsConnected, setWsError, setOnlineUsersCount } = uiSlice.actions;

export default uiSlice.reducer;
