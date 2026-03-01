// vite.config.ts
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,         // Puerto fijo para evitar cambios
    open: true,         // Abre el navegador automáticamente
  },
  build: {
    outDir: 'dist',
    sourcemap: true,
  },
  resolve: {
    alias: {
      '@': '/src',      // Alias útil: import Componente from '@/components/...'
    },
  },
});
