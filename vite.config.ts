import { defineConfig } from 'vite'

export default defineConfig({
  base: '/nika-quest/',
  server: { allowedHosts: ['.preview.chatgpt.site'] },
  preview: { allowedHosts: ['.preview.chatgpt.site'] },
})
