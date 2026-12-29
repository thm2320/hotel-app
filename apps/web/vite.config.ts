import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  const { API_HOST = 'http://localhost:3000', WEB_PORT = '5173' } = loadEnv(
    mode,
    import.meta.dirname,
    ['API_HOST', 'WEB_PORT'],
  );
  return {
    plugins: [react()],
    server: {
      port: Number(WEB_PORT),
      strictPort: true,
      proxy: { '/api': API_HOST },
    },
  };
});
