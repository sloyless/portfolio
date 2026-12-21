import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: '/',
  build: {
    // antd is the bulk of the bundle; the vendor chunk is still ~250 kB gzipped.
    chunkSizeWarningLimit: 900,
    rolldownOptions: {
      output: {
        // Keep third-party code in its own long-cached chunk so content edits
        // don't invalidate it for returning visitors.
        codeSplitting: {
          groups: [{ name: 'vendor', test: /[\\/]node_modules[\\/]/ }],
        },
      },
    },
  },
});
