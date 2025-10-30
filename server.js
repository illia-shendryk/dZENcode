import fs from 'node:fs/promises'
import express from 'express'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { dirname, resolve } from 'node:path'
import apiRoutes from './server/api/routes.js'
import { initBroadcast } from './server/api/broadcast.js'

const __dirname = dirname(fileURLToPath(import.meta.url))

const isProduction = process.env.NODE_ENV === 'production'
const port = process.env.PORT || 5173
const base = process.env.BASE || '/'

// Инициализация WebSocket broadcast (будет подключено из websocket.js)
let broadcastToAll = null

// Функция для установки broadcast функции
export function setBroadcastFunction(fn) {
  broadcastToAll = fn
  initBroadcast(fn)
  console.log('✅ Broadcast function set')
}

const templatePath = resolve(__dirname, './dist/client/index.html')
const manifestPath = resolve(__dirname, './dist/client/.vite/ssr-manifest.json')

const templateHtml = isProduction
  ? await fs.readFile(templatePath, 'utf-8')
  : ''
const ssrManifest = isProduction
  ? JSON.parse(await fs.readFile(manifestPath, 'utf-8'))
  : undefined

const app = express()

// Middleware для парсинга JSON
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// API routes
app.use('/api', apiRoutes)

let vite
if (!isProduction) {
  const { createServer } = await import('vite')
  vite = await createServer({
    server: { middlewareMode: true },
    appType: 'custom',
    base
  })
  app.use(vite.middlewares)
} else {
  const compression = (await import('compression')).default
  const sirv = (await import('sirv')).default
  app.use(compression())
  app.use(base, sirv(resolve(__dirname, './dist/client'), { extensions: [] }))
}

app.use(async (req, res) => {
  try {
    const url = req.originalUrl.replace(base, '')

    let template
    let render
    if (!isProduction) {
      template = await fs.readFile(resolve(__dirname, './index.html'), 'utf-8')
      template = await vite.transformIndexHtml(url, template)
      render = (await vite.ssrLoadModule('/src/entry-server.tsx')).render
    } else {
      template = templateHtml
      render = (await import(pathToFileURL(resolve(__dirname, './dist/server/entry-server.js')).href)).render
    }

    const rendered = await render(url, ssrManifest)

    // Сериализуем Redux state для передачи клиенту
    const reduxStateScript = rendered.reduxState
      ? `<script>window.__REDUX_STATE__ = ${JSON.stringify(rendered.reduxState).replace(/</g, '\\u003c')}</script>`
      : ''

    const html = template
      .replace(`<!--app-head-->`, rendered.head ?? '')
      .replace(`<!--app-html-->`, rendered.html ?? '')
      .replace(`</body>`, `${reduxStateScript}</body>`)

    res.status(200).set({ 'Content-Type': 'text/html' }).send(html)
  } catch (e) {
    vite?.ssrFixStacktrace?.(e)
    console.error(e.stack)
    res.status(500).end(e.stack)
  }
})

const server = app.listen(port, () => {
  console.log(`✅ SSR server running at: http://localhost:${port}`)
})

// Экспортируем сервер для WebSocket подключения
export { server }
