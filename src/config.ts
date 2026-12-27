/**
 * wagmi configuration for Railfi (testnet only).
 */

import { createConfig } from 'wagmi'
import { injected, walletConnect } from 'wagmi/connectors'
import { arcTestnet, sepolia, baseSepolia, arbitrumSepolia, polygonAmoy } from 'viem/chains'
import { transportFor } from './lib/rpc'

const chains = [arcTestnet, sepolia, baseSepolia, arbitrumSepolia, polygonAmoy] as const

const projectId = import.meta.env.VITE_WALLETCONNECT_PROJECT_ID

export const config = createConfig({
  chains,
  connectors: projectId ? [injected(), walletConnect({ projectId })] : [injected()],
  transports: {
    [arcTestnet.id]: transportFor(arcTestnet.id),
    [sepolia.id]: transportFor(sepolia.id),
    [baseSepolia.id]: transportFor(baseSepolia.id),
    [arbitrumSepolia.id]: transportFor(arbitrumSepolia.id),
    [polygonAmoy.id]: transportFor(polygonAmoy.id),
  },
})
