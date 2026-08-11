// Vite dev-server plugin: mounts the shared /api handlers on the same
// process as the frontend, so `npm run dev` uses one command.
import { buildApiRouter } from './server/apiHandler.mjs'
import { ensureEnv } from './server/env.mjs'

ensureEnv()

export default function apiPlugin() {
  const router = buildApiRouter()
  return {
    name: 'mayer-api-bridge',
    configureServer(server) {
      server.middlewares.use('/api', router)
    },
    configurePreviewServer(server) {
      server.middlewares.use('/api', router)
    }
  }
}