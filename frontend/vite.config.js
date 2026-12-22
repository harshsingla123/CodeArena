import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  // Windows with Hyper-V can reserve lower ports such as 5173. Must match CLIENT_URL in backend/.env.
  server: { port: 15173 },
})
