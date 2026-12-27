# Railfi

Railfi is a testnet payments app. Connect a wallet, send and receive USDC, EURC and cirBTC to a wallet address or a Sepolia ENS name, swap and bridge across Arc, Ethereum, Base, Arbitrum and Polygon testnets, manage a unified USDC balance with Gateway, and review everything in an activity dashboard.

Built with [Arc Studio](https://studio.arc.io)

## What you can do

- **Send and receive**: pay a `0x` address or an ENS name (resolved on Ethereum Sepolia), share your address as a QR code, and create payment links that prefill the Send form.
- **Swap**: USDC, EURC and cirBTC on Arc Testnet.
- **Bridge**: move USDC, EURC or cirBTC between the five testnets. Interrupted transfers can be resumed.
- **Gateway**: deposit USDC into a unified balance, then withdraw or send it on any supported network.
- **Activity**: sends, swaps, bridges and Gateway moves with live status (pending, confirmed, failed or cancelled) and explorer links, stored in your browser.
- **Wallet safety**: only one wallet request runs at a time, cancellations are reported plainly, and failures include technical details.

Railfi works on testnets only. Get test funds from the faucet at https://faucet.circle.com.

## Tech stack

React, TypeScript, Vite, Tailwind CSS, wagmi, viem, ConnectKit, and Circle App Kit.

## Development

Prerequisites: [Bun](https://bun.sh).

```bash
bun install
bun run dev
```

Other scripts: `bun run check` (lint and typecheck).

### Environment variables

- `VITE_WALLETCONNECT_PROJECT_ID` (optional): enables WalletConnect wallets.
- `VITE_EURC_ARC_TESTNET`, `VITE_EURC_ETHEREUM_SEPOLIA`, `VITE_EURC_BASE_SEPOLIA`: EURC contract addresses on those testnets.
- `VITE_CIRBTC_ARC_TESTNET`: cirBTC contract address on Arc Testnet.
- `VITE_POLYGON_AMOY_RPC`: public RPC URL for Polygon Amoy (used before the default RPC).

## Hardened testnet build

See HARDENING_REPORT.md for the recovery model, security controls, and release limitations.

Run with Bun 1.3.14: bun install --frozen-lockfile, bun run lint, bun run typecheck, bun run test, bun run build, and bun run dev.

The app requires HTTPS (localhost allowed) and a browser supporting Web Locks for wallet operations. Testnet only. Set a public VITE_WALLETCONNECT_PROJECT_ID if using WalletConnect. History is browser-local, not remotely backed up.


## Gateway withdrawal scope

RailFi supports deposits, standard withdrawals and sends. Emergency withdrawal is an external recovery procedure. Follow [Circle Gateway guidance](https://developers.circle.com/gateway/quickstarts/unified-balance-evm) for recovery. Never repeat an unresolved signed intent.
