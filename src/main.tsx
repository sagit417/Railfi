import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { WagmiProvider } from 'wagmi'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ConnectKitProvider } from 'connectkit'
import { MotionConfig } from 'framer-motion'
import { Toaster } from 'sonner'
import { config } from './config'
import App from './App'
import { ErrorBoundary } from './components/ErrorBoundary'
import { installShareSync } from './lib/share'
import '@fontsource-variable/bricolage-grotesque'
import '@fontsource-variable/hanken-grotesk'
import '@fontsource-variable/jetbrains-mono'
import './index.css'

const queryClient = new QueryClient()

installShareSync()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <MotionConfig reducedMotion="user">
      <WagmiProvider config={config}>
        <QueryClientProvider client={queryClient}>
          <ConnectKitProvider
            mode="dark"
            customTheme={{
              '--ck-font-family': "'Hanken Grotesk Variable', sans-serif",
              '--ck-border-radius': '20px',
              '--ck-overlay-background': 'rgba(4, 9, 18, 0.72)',
              '--ck-overlay-backdrop-filter': 'blur(12px)',
              '--ck-primary-button-background': 'linear-gradient(180deg, #dfecfb 0%, #9ebfeb 100%)',
              '--ck-primary-button-hover-background': 'linear-gradient(180deg, #e8f2fc 0%, #b3cdf0 100%)',
              '--ck-primary-button-color': '#07101e',
              '--ck-primary-button-border-radius': '14px',
              '--ck-primary-button-font-weight': '600',
              '--ck-connectbutton-background': 'rgba(255, 255, 255, 0.075)',
              '--ck-connectbutton-hover-background': 'rgba(255, 255, 255, 0.12)',
              '--ck-connectbutton-active-background': 'rgba(255, 255, 255, 0.15)',
              '--ck-connectbutton-color': '#f4f8fd',
              '--ck-connectbutton-border-radius': '9999px',
              '--ck-connectbutton-box-shadow': 'inset 0 0 0 1px rgba(190, 212, 245, 0.16), 0 8px 20px -12px rgba(0, 0, 0, 0.65)',
              '--ck-body-background': '#0b1628',
              '--ck-body-background-secondary': 'rgba(255, 255, 255, 0.05)',
              '--ck-body-background-tertiary': 'rgba(255, 255, 255, 0.08)',
              '--ck-body-color': '#f4f8fd',
              '--ck-body-color-muted': '#8fa3bd',
              '--ck-body-divider': 'rgba(190, 212, 245, 0.11)',
            }}
          >
            <ErrorBoundary>
              <App />
            </ErrorBoundary>
            <Toaster
              position="top-center"
              toastOptions={{
                style: {
                  background: 'rgba(14, 27, 47, 0.92)',
                  color: '#f4f8fd',
                  border: '1px solid rgba(190, 212, 245, 0.16)',
                  backdropFilter: 'blur(20px)',
                  WebkitBackdropFilter: 'blur(20px)',
                  borderRadius: '16px',
                  boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.08), 0 20px 44px -16px rgba(0,0,0,0.75)',
                  fontFamily: "'Hanken Grotesk Variable', system-ui, sans-serif",
                  fontSize: '13.5px',
                  fontWeight: 500,
                },
              }}
            />
          </ConnectKitProvider>
        </QueryClientProvider>
      </WagmiProvider>
    </MotionConfig>
  </StrictMode>,
)
