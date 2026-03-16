import { resolve } from 'path'
import { defineConfig } from 'vite'

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        about: resolve(__dirname, 'about.html'),
        elramo: resolve(__dirname, 'elramo.html'),
        carneycal: resolve(__dirname, 'carneycal.html'),
        error: resolve(__dirname, 'error.html')
      }
    }
  }
})