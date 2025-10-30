import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { Product } from '@/types/Interfaces';

// Интерфейс состояния продуктов
interface ProductsState {
  items: Product[];
  loading: boolean;
  error: string | null;
}

// Начальное состояние
const initialState: ProductsState = {
  items: [],
  loading: false,
  error: null,
};

// Async thunk для загрузки продуктов с фильтрацией по категории
export const fetchProducts = createAsyncThunk(
  'products/fetchProducts',
  async (category?: string) => {
    const params = category && category !== 'all'
      ? `?category=${encodeURIComponent(category)}`
      : '';
    const response = await fetch(`/api/products${params}`);
    if (!response.ok) {
      throw new Error('Failed to fetch products');
    }
    const data = await response.json();
    return data.products as Product[];
  }
);

// Async thunk для загрузки продуктов по arrivalId
export const fetchProductsByArrival = createAsyncThunk(
  'products/fetchProductsByArrival',
  async (arrivalId: number) => {
    const response = await fetch(`/api/products/by-arrival/${arrivalId}`);
    if (!response.ok) {
      throw new Error('Failed to fetch products by arrival');
    }
    const data = await response.json();
    return data.products as Product[];
  }
);

// Async thunk для создания продукта
export const createProduct = createAsyncThunk(
  'products/createProduct',
  async (productData: Omit<Product, 'id'>) => {
    const response = await fetch('/api/products', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(productData),
    });
    if (!response.ok) {
      throw new Error('Failed to create product');
    }
    const data = await response.json();
    return data.product as Product;
  }
);

// Async thunk для обновления продукта
export const updateProduct = createAsyncThunk(
  'products/updateProduct',
  async ({ id, updates }: { id: number; updates: Partial<Product> }) => {
    const response = await fetch(`/api/products/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updates),
    });
    if (!response.ok) {
      throw new Error('Failed to update product');
    }
    const data = await response.json();
    return data.product as Product;
  }
);

// Async thunk для удаления продукта
export const deleteProduct = createAsyncThunk(
  'products/deleteProduct',
  async (id: number) => {
    const response = await fetch(`/api/products/${id}`, {
      method: 'DELETE',
    });
    if (!response.ok) {
      throw new Error('Failed to delete product');
    }
    return id;
  }
);

// Slice для управления продуктами
const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    // Установить список продуктов (для SSR или WebSocket)
    setProducts: (state, action: PayloadAction<Product[]>) => {
      state.items = action.payload;
      state.loading = false;
      state.error = null;
    },
    // Добавить продукт локально (для WebSocket)
    addProduct: (state, action: PayloadAction<Product>) => {
      const exists = state.items.some(p => p.id === action.payload.id);
      if (!exists) {
        state.items.push(action.payload);
      } else {
      }
    },
    // Обновить продукт локально (для WebSocket)
    updateProductLocal: (state, action: PayloadAction<Product>) => {
      const index = state.items.findIndex(p => p.id === action.payload.id);
      if (index !== -1) {
        state.items[index] = action.payload;
      }
    },
    // Удалить продукт локально (для WebSocket)
    removeProduct: (state, action: PayloadAction<number>) => {
      state.items = state.items.filter(p => p.id !== action.payload);
    },
    // Очистить ошибку
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    // Загрузка продуктов
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.items = action.payload;
        state.loading = false;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch products';
      });

    // Загрузка продуктов по arrivalId
    builder
      .addCase(fetchProductsByArrival.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProductsByArrival.fulfilled, (state, action) => {
        // Обновляем items, добавляя новые products или обновляя существующие
        const newProducts = action.payload;
        newProducts.forEach(newProduct => {
          const index = state.items.findIndex(p => p.id === newProduct.id);
          if (index !== -1) {
            state.items[index] = newProduct;
          } else {
            state.items.push(newProduct);
          }
        });
        state.loading = false;
      })
      .addCase(fetchProductsByArrival.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch products by arrival';
      });

    // Создание продукта
    builder
      .addCase(createProduct.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createProduct.fulfilled, (state, action) => {
        // Проверяем, существует ли уже продукт с таким ID (может быть добавлен через WebSocket)
        const exists = state.items.some(p => p.id === action.payload.id);
        if (!exists) {
          state.items.push(action.payload);
        }
        state.loading = false;
      })
      .addCase(createProduct.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to create product';
      });

    // Обновление продукта
    builder
      .addCase(updateProduct.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateProduct.fulfilled, (state, action) => {
        const index = state.items.findIndex(p => p.id === action.payload.id);
        if (index !== -1) {
          state.items[index] = action.payload;
        }
        state.loading = false;
      })
      .addCase(updateProduct.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to update product';
      });

    // Удаление продукта
    builder
      .addCase(deleteProduct.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteProduct.fulfilled, (state, action) => {
        state.items = state.items.filter(p => p.id !== action.payload);
        state.loading = false;
      })
      .addCase(deleteProduct.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to delete product';
      });
  },
});

export const {
  setProducts,
  addProduct,
  updateProductLocal,
  removeProduct,
  clearError,
} = productsSlice.actions;

export default productsSlice.reducer;
