import { StrictMode } from 'react'
import { hydrateRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import { makeStore } from './lib/redux/store'
import type { RootState } from './lib/redux/store'
import './styles/index.scss'

// Получаем preloaded state из SSR
const preloadedState = (window as any).__REDUX_STATE__ as Partial<RootState> | undefined
if (preloadedState) {
  delete (window as any).__REDUX_STATE__
}

// Создаем store с preloaded state и включаем WebSocket на клиенте
const store = makeStore(preloadedState, true)

hydrateRoot(
  document.getElementById('root')!,
  <StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </Provider>
  </StrictMode>
)
