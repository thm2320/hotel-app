import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  const { API_HOST = 'http://localhost:3000' } = loadEnv(
    mode,
    import.meta.dirname,
    'API_HOST',
  );
  return {
    plugins: [react()],
    server: { proxy: { '/api': API_HOST } },
  };
});
