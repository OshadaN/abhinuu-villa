import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const CSP =
  "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self' data:; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'"

// The strict Content-Security-Policy is injected for production builds only
// (the dev server needs inline scripts for hot reload).
const cspPlugin = () => ({
  name: 'inject-csp',
  apply: 'build',
  transformIndexHtml: () => [
    { tag: 'meta', attrs: { 'http-equiv': 'Content-Security-Policy', content: CSP }, injectTo: 'head-prepend' }
  ]
})

export default defineConfig({
  plugins: [react(), cspPlugin()],
  assetsInclude: ['**/*.PNG', '**/*.JPG', '**/*.JPEG'],
  server: { host: true, port: 5173 }, // host: true shows the Network (IP) URL so phones on the same Wi-Fi can open the site
  preview: { host: true, port: 4173 },
  appType: 'spa', // /gallery, /contact-us … fall back to index.html on refresh
  build: {
    target: 'es2020',
    sourcemap: false,
    rollupOptions: { output: { manualChunks: { gsap: ['gsap'], react: ['react', 'react-dom'] } } }
  }
})
