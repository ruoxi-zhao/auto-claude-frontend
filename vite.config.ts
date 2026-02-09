import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  base: "./",
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    allowedHosts: ["5173--main--lihaoran-00bf336e11f040aeaa09--lihaoran.coder.xa.rdev.tech"],
    proxy: {
      '/api': {
        target: 'https://8080--main--lihaoran-885dbf575e53456eb65f--lihaoran.coder.xa.rdev.tech/',
        changeOrigin: true,
        secure: false,
      },
    },
  },
})
