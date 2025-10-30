import { useRef } from 'react';
import type { ReactNode } from 'react';
import { Provider } from 'react-redux';
import { makeStore } from '@/lib/redux/store';
import type { RootState, AppStore } from '@/lib/redux/store';

interface StoreProviderProps {
  children: ReactNode;
  initialState?: Partial<RootState>;
}

// Получаем preloaded state из SSR
function getPreloadedState(): Partial<RootState> | undefined {
  if (typeof window !== 'undefined' && (window as any).__REDUX_STATE__) {
    const state = (window as any).__REDUX_STATE__;
    // Удаляем state из window после использования
    delete (window as any).__REDUX_STATE__;
    return state;
  }
  return undefined;
}

// Provider для Redux store с поддержкой SSR
export function StoreProvider({ children, initialState }: StoreProviderProps) {
  const storeRef = useRef<AppStore | null>(null);

  if (!storeRef.current) {
    // Используем SSR state если есть, иначе initialState
    const preloadedState = getPreloadedState() || initialState;
    storeRef.current = makeStore(preloadedState);
  }

  return <Provider store={storeRef.current!}>{children}</Provider>;
}
