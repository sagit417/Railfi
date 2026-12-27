import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'
import { nodePolyfills } from 'vite-plugin-node-polyfills'

export default defineConfig({
  plugins: [react(), nodePolyfills()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
    dedupe: ['react', 'react-dom'],
  },
  build: {
    target: 'es2020',
    rollupOptions: {
      output: {
        onlyExplicitManualChunks: true,
        manualChunks(id) {
          if (!id.includes('/node_modules/')) return
          if (/\/(react|react-dom|scheduler)\//.test(id) && !id.includes('@web3icons')) return 'react-runtime'
          if (/\/(framer-motion|motion-dom|motion-utils)\//.test(id)) return 'motion'
          if (id.includes('/@adraffy/ens-normalize/')) return 'ens'
          if (id.includes('/@circle-fin/adapter-viem-v2/')) return 'circle-adapter'
          if (id.includes('/@circle-fin/app-kit/')) return 'circle-sdk'
        },
      },
    },
  },
  optimizeDeps: {
    include: [
      'react',
      'react-dom',
      'react-dom/client',
      'react/jsx-runtime',
      '@tanstack/react-query',
      'wagmi',
      'wagmi/chains',
      'wagmi/connectors',
      'viem',
      'viem/chains',
      'connectkit',
      'framer-motion',
      'lucide-react',
      'sonner',
      'clsx',
      'tailwind-merge',
      'vite-plugin-node-polyfills/shims/buffer',
      'vite-plugin-node-polyfills/shims/global',
      'vite-plugin-node-polyfills/shims/process',
    ],
  },
  server: {
    allowedHosts: [],
    cors: false,
    host: "127.0.0.1",
  },
})
