import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: '/pick-a-dinner/',
  plugins: [react()],
  build: { outDir: 'build' },
  test: { environment: 'jsdom', setupFiles: './src/setupTests.js', globals: true },
});
