import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            {
              name: 'react-vendor',
              test: /node_modules[\\/](react|react-dom|react-router-dom|react-router|zustand|immer)[\\/]/,
            },
            {
              name: 'motion-vendor',
              test: /node_modules[\\/](motion|motion-dom|motion-utils)[\\/]/,
            },
            {
              name: 'lottie-vendor',
              test: /node_modules[\\/](lottie-react|lottie-web)[\\/]/,
            },
          ],
        },
      },
    },
  },
});
