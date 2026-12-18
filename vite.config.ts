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
              test: /node_modules[\\/](react|react-dom|zustand|immer)[\\/]/,
            },
            {
              name: 'motion-vendor',
              test: /node_modules[\\/](framer-motion|motion)[\\/]/,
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
