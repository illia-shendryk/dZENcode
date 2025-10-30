import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { Provider } from 'react-redux'
import { StaticRouter } from 'react-router-dom'
import App from './App'
import { makeStore } from './lib/redux/store'
import { getAllProducts, getAllArrivals } from './lib/data/storage'

interface RenderOptions {
  url: string
}

export async function render(url: string = '/') {
  const products = await getAllProducts()
  const arrivals = await getAllArrivals()

  const preloadedState = {
    products: {
      items: products,
      loading: false,
      error: null,
    },
    arrivals: {
      items: arrivals,
      loading: false,
      error: null,
    },
    ui: {
      wsConnected: false,
      wsError: null,
      onlineUsersCount: 0,
    },
  }

  // Создаем store с preloaded state
  const store = makeStore(preloadedState, false)

  // Рендерим приложение с Redux Provider и StaticRouter для SSR
  const html = renderToString(
    <StrictMode>
      <Provider store={store}>
        <StaticRouter location={url}>
          <App />
        </StaticRouter>
      </Provider>
    </StrictMode>
  )

  // Сериализуем state для передачи клиенту
  const reduxState = store.getState()

  // SEO meta tags
  const head = `
    <meta name="description" content="dZENcode - Product and Arrivals Management System" />
    <meta property="og:title" content="dZENcode" />
    <meta property="og:description" content="Product and Arrivals Management System" />
    <meta property="og:type" content="website" />
    <title>dZENcode - Product Management</title>
  `

  return {
    html,
    reduxState,
    head,
  }
}
