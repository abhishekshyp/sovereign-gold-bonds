import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// base './' keeps asset and data URLs relative, so the build works on
// GitHub Pages project sites (/<repo>/) as well as at a domain root.
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
  // Recharts is most of the bundle; one ~710 kB chunk (~210 kB gzipped) is fine here.
  build: { chunkSizeWarningLimit: 800 },
})
