import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/three')) return 'three-core';
          if (id.includes('node_modules/@react-three')) return 'r3f-ecosystem';
          if (
            id.includes('node_modules/gsap') ||
            id.includes('node_modules/framer-motion') ||
            id.includes('node_modules/lenis')
          ) {
            return 'motion-libs';
          }
          if (id.includes('node_modules/howler')) return 'audio-lib';
        },
      },
    },
    chunkSizeWarningLimit: 900,
  },
})
