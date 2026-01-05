import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { visualizer } from 'rollup-plugin-visualizer';
import Inspect from 'vite-plugin-inspect';
import mkcert from 'vite-plugin-mkcert';

// ESM-style Vite config
export default defineConfig(({ mode }) => {
  // Load environment variables
  const env = loadEnv(mode, process.cwd());

  const ANALYZE = env.VITE_ANALYZE === 'true';
  const vitePort = env.DEV_PORT || 5173; // Default to 5173 if DEV_PORT is not set
  const expressApiPort = env.EXPRESS_API_PORT || 3000; // Default to 3000 if EXPRESS_API_PORT is not set

  return {
    plugins: [
      react(),
      ANALYZE &&
        visualizer({
          filename: './dist/stats.html',
          open: false,
          gzipSize: true,
          brotliSize: true,
        }),
      Inspect(),
      mkcert(), // Automatically generate and use local SSL certificates
    ].filter(Boolean), // Filter out null values
    envPrefix: ['VITE_', 'ANALYZE'],
    build: {
      sourcemap: false,
      chunkSizeWarningLimit: 500,
      rollupOptions: {
        output: {
          manualChunks: {
            'vendor-react': ['react', 'react-dom', 'react-router-dom'],
          },
        },
      },
    },
    server: {
      https: false, // Just enable https without needing manual certificate paths
      port: vitePort,
      open: true,
      proxy: {
        '/api': {
          target: `http://localhost:${expressApiPort}`,
          changeOrigin: true,
          secure: false,
        },
      },
    },
  };
});
