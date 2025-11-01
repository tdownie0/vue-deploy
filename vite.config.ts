import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import tailwindcss from '@tailwindcss/vite'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    vueDevTools(), // Keep Vue DevTools
    tailwindcss(), // Add the Tailwind CSS plugin
  ],
  resolve: {
    alias: {
      // Keep your existing, correct alias definition
      '@': fileURLToPath(new URL('./src', import.meta.url))
    },
  },
})