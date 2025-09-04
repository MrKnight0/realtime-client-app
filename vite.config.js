import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      devOptions: {
        enabled: true // 👈 habilita PWA en modo dev
      },
      manifest: {
        name: 'Realtime Chat',
        short_name: 'ChatRT',
        description: 'Chat en tiempo real con Socket.IO',
        theme_color: '#111827',
        background_color: '#111827',
        display: 'standalone',
        scope: 'https://realtime-client-kev121ode-emanuel-joms-projects.vercel.app/',
        start_url: 'https://realtime-client-kev121ode-emanuel-joms-projects.vercel.app/',
        icons: [
          {
            src: '/pwa-192x192.png',
            sizes: '192x192',
            type: 'image/png'
          },
          {
            src: '/pwa-512x512.png',
            sizes: '512x512',
            type: 'image/png'
          },
          {
            src: '/pwa-512x512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any maskable'
          }
        ]
      }
    })
  ]
})
