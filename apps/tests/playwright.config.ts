import { defineConfig } from '@playwright/test';
export default defineConfig({
  timeout: 20000,
  use: { baseURL: 'http://localhost:3000' },
});
