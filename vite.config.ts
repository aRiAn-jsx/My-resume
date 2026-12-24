import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  base: '/dist/hero/',
  plugins: [react(), tailwindcss()],
  publicDir: false,
  build: {
    outDir: path.resolve(__dirname, 'dist/hero'),
    emptyOutDir: true,
    sourcemap: false,
    cssCodeSplit: false,
    rollupOptions: {
      input: path.resolve(__dirname, 'src/hero/main.tsx'),
      output: {
        entryFileNames: 'hero.js',
        chunkFileNames: 'hero-[name].js',
        assetFileNames: (assetInfo) => {
          if (assetInfo.name && assetInfo.name.endsWith('.css')) {
            return 'hero.css';
          }
          return 'assets/[name]-[hash][extname]';
        },
      },
    },
  },
});
