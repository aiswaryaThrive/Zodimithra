import path from "path"
import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"
import svgr from 'vite-plugin-svgr'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), svgr()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  define: {
    'process.env': {},
    global: {},
    __dirname: JSON.stringify(__dirname)
  },
  server: {
    proxy: {
      '/horoscope-api': {
        target: 'https://horoscope-app-api.vercel.app',
        changeOrigin: true,
        rewrite: (path: string) => path.replace(/^\/horoscope-api/, ''),
        followRedirects: true,
      },
      '/prokerala-api': {
        target: 'https://api.prokerala.com',
        changeOrigin: true,
        rewrite: (path: string) => path.replace(/^\/prokerala-api/, ''),
        followRedirects: true,
      },
    },
  },
})
