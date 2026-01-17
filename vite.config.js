import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {

      '/users': 'http://localhost:8080',
      '/products': 'http://localhost:8080',
      '/product': 'http://localhost:8080',
      '/cart': 'http://localhost:8080',
      '/orders': 'http://localhost:8080',
      '/order': 'http://localhost:8080',
      '/production': 'http://localhost:8080',
      '/stock': 'http://localhost:8080',
      '/suppliers': 'http://localhost:8080',
      '/drivers': 'http://localhost:8080',
      '/delivery': 'http://localhost:8080',
      '/configs': 'http://localhost:8080',
      '/logs': 'http://localhost:8080'

    }
  }
})
