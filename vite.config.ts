import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes('node_modules')) return;

          if (/[\\/]node_modules[\\/]framer-motion[\\/]/.test(id)) {
            return 'motion';
          }

          if (
            /[\\/]node_modules[\\/](react|react-dom|scheduler|react-router|react-router-dom)[\\/]/.test(
              id
            )
          ) {
            return 'react-vendor';
          }

          if (
            /[\\/]node_modules[\\/](@headlessui|lucide-react)[\\/]/.test(id)
          ) {
            return 'ui-vendor';
          }
        },
      },
    },
  },
});