import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Base path configuré pour GitHub Pages : https://diallo-alpha-oumar.github.io/alpha-oumar-portfolio/
export default defineConfig(({ command }) => ({
  plugins: [react()],
  base: command === 'serve' ? '/' : '/alpha-oumar-portfolio/',
}));
