import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Relative base lets the exact same production build work on both
// Vercel (/) and GitHub Pages (https://<user>.github.io/<repo>/).
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
  },
});
