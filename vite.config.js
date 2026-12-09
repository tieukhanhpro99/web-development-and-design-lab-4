import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'node:path'

export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    rolldownOptions: {
      input: [
        'index.html',
        'exercise1/index.html',
        'exercise2/index.html',
        'exercise3/index.html',
        'exercise4/index.html',
        'weather/index.html',
        'homework1/index.html',
        'homework2/index.html',
      ].map(file => resolve(import.meta.dirname, file)),
    },
  },
})
