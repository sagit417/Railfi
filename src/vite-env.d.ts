/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_WALLETCONNECT_PROJECT_ID?: string
  readonly VITE_EURC_ARC_TESTNET?: string
  readonly VITE_EURC_ETHEREUM_SEPOLIA?: string
  readonly VITE_EURC_BASE_SEPOLIA?: string
  readonly VITE_CIRBTC_ARC_TESTNET?: string
  readonly VITE_POLYGON_AMOY_RPC?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
