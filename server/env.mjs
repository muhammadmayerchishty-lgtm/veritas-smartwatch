// Tiny .env loader using Node's built-in process.loadEnvFile.
// Used by the Vite dev plugin + cron script where `--env-file` isn't passed.
import { existsSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const PROJECT_ROOT = path.resolve(__dirname, '..')

export function ensureEnv() {
  if (process.env.GEMINI_API_KEY || process.env.SHEETS_BRIDGE_URL) return
  const envPath = path.join(PROJECT_ROOT, '.env')
  if (existsSync(envPath)) {
    try {
      process.loadEnvFile(envPath)
    } catch {
      /* ignore malformed env; handlers fall back to unconfigured */
    }
  }
}

export { PROJECT_ROOT }