import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// Port comes from the harness (BENCH_PORT) so each app can be previewed on its own port.
const port = Number(process.env.BENCH_PORT) || 4180;

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: { fs: { allow: ['..', '../..'] } },
  preview: { port, strictPort: true },
  build: { sourcemap: false, chunkSizeWarningLimit: 2000 },
});
