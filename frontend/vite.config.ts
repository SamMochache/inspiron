import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'

const root = dirname(fileURLToPath(import.meta.url))

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(root, 'index.html'),
        "about": resolve(root, 'pages/about/index.html'),
        "commercial": resolve(root, 'pages/commercial/index.html'),
        "contact-quote": resolve(root, 'pages/contact-quote/index.html'),
        "empowered-website": resolve(root, 'pages/empowered-website/index.html'),
        "enquiries-admin": resolve(root, 'pages/enquiries-admin/index.html'),
        "home": resolve(root, 'pages/home/index.html'),
        "our-process": resolve(root, 'pages/our-process/index.html'),
        "privacy-policy": resolve(root, 'pages/privacy-policy/index.html'),
        "projects": resolve(root, 'pages/projects/index.html'),
        "residential": resolve(root, 'pages/residential/index.html'),
        "service-detail": resolve(root, 'pages/service-detail/index.html'),
        "services": resolve(root, 'pages/services/index.html'),
      },
    },
  },
})
