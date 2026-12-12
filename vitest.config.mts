import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    include: ['src/**/*.test.tsx', 'example/src/**/*.test.tsx'],
    environment: 'jsdom',
    alias: {
      '@leptest/rcl': fileURLToPath(new URL('./src/index.tsx', import.meta.url))
    }
  }
})
