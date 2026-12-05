import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

function resolveBasePath(command) {
  if (process.env.VITE_BASE_PATH) {
    return process.env.VITE_BASE_PATH;
  }
  if (command === 'serve') {
    return '/';
  }
  if (process.env.RENDER) {
    return '/';
  }
  if (process.env.GITHUB_ACTIONS) {
    return '/alpha-oumar-portfolio/';
  }
  return './';
}

export default defineConfig(({ command }) => ({
  plugins: [react()],
  base: resolveBasePath(command),
}));
