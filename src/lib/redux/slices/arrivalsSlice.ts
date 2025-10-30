import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { Arrival } from '@/types/Interfaces';

// Интерфейс состояния приходов
interface ArrivalsState {
  items: Arrival[];
  loading: boolean;
  error: string | null;
}

// Начальное состояние
const initialState: ArrivalsState = {
  items: [],
  loading: false,
  error: null,
};

// Async thunk для загрузки приходов
export const fetchArrivals = createAsyncThunk(
  'arrivals/fetchArrivals',
  async () => {
    const response = await fetch('/api/arrivals');
    if (!response.ok) {
      throw new Error('Failed to fetch arrivals');
    }
    const data = await response.json();
    return data.arrivals as Arrival[];
  }
);

// Async thunk для создания прихода
export const createArrival = createAsyncThunk(
  'arrivals/createArrival',
  async (arrivalData: Omit<Arrival, 'id'>) => {
    const response = await fetch('/api/arrivals', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(arrivalData),
    });
    if (!response.ok) {
      throw new Error('Failed to create arrival');
    }
    const data = await response.json();
    return data.arrival as Arrival;
  }
);

// Async thunk для обновления прихода
export const updateArrival = createAsyncThunk(
  'arrivals/updateArrival',
  async ({ id, updates }: { id: number; updates: Partial<Arrival> }) => {
    const response = await fetch(`/api/arrivals/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updates),
    });
    if (!response.ok) {
      throw new Error('Failed to update arrival');
    }
    const data = await response.json();
    return data.arrival as Arrival;
  }
);

// Async thunk для удаления прихода
export const deleteArrival = createAsyncThunk(
  'arrivals/deleteArrival',
  async (id: number) => {
    const response = await fetch(`/api/arrivals/${id}`, {
      method: 'DELETE',
    });
    if (!response.ok) {
      throw new Error('Failed to delete arrival');
    }
    return id;
  }
);

// Slice для управления приходами
const arrivalsSlice = createSlice({
  name: 'arrivals',
  initialState,
  reducers: {
    // Установить список приходов (для SSR или WebSocket)
    setArrivals: (state, action: PayloadAction<Arrival[]>) => {
      state.items = action.payload;
      state.loading = false;
      state.error = null;
    },
    // Добавить приход локально (для WebSocket)
    addArrival: (state, action: PayloadAction<Arrival>) => {
      const exists = state.items.some(a => a.id === action.payload.id);
      if (!exists) {
        state.items.push(action.payload);
      } else {
      }
    },
    // Обновить приход локально (для WebSocket)
    updateArrivalLocal: (state, action: PayloadAction<Arrival>) => {
      const index = state.items.findIndex(a => a.id === action.payload.id);
      if (index !== -1) {
        state.items[index] = action.payload;
      }
    },
    // Удалить приход локально (для WebSocket)
    removeArrival: (state, action: PayloadAction<number>) => {
      state.items = state.items.filter(a => a.id !== action.payload);
    },
    // Очистить ошибку
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    // Загрузка приходов
    builder
      .addCase(fetchArrivals.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchArrivals.fulfilled, (state, action) => {
        state.items = action.payload;
        state.loading = false;
      })
      .addCase(fetchArrivals.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch arrivals';
      });

    // Создание прихода
    builder
      .addCase(createArrival.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createArrival.fulfilled, (state, action) => {
        state.loading = false;
      })
      .addCase(createArrival.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to create arrival';
      });

    // Обновление прихода
    builder
      .addCase(updateArrival.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateArrival.fulfilled, (state, action) => {
        const index = state.items.findIndex(a => a.id === action.payload.id);
        if (index !== -1) {
          state.items[index] = action.payload;
        }
        state.loading = false;
      })
      .addCase(updateArrival.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to update arrival';
      });

    // Удаление прихода
    builder
      .addCase(deleteArrival.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteArrival.fulfilled, (state, action) => {
        state.items = state.items.filter(a => a.id !== action.payload);
        state.loading = false;
      })
      .addCase(deleteArrival.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to delete arrival';
      });
  },
});

export const {
  setArrivals,
  addArrival,
  updateArrivalLocal,
  removeArrival,
  clearError,
} = arrivalsSlice.actions;

export default arrivalsSlice.reducer;
