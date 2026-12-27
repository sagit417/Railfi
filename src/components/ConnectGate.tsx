import { motion } from 'framer-motion'
import { ConnectKitButton } from 'connectkit'
import { ArrowLeftRight, Landmark, ShieldCheck } from 'lucide-react'
import { EASE_SMOOTH } from '@/lib/motion'
import { RailfiMark } from './Logo'
import { Card } from './ui'

const POINTS = [
  { Icon: ArrowLeftRight, title: 'Send, swap and bridge', body: 'USDC, EURC and cirBTC across Arc, Ethereum, Base, Arbitrum and Polygon testnets.' },
  { Icon: Landmark, title: 'One USDC balance', body: 'Deposit once with Gateway, then withdraw or pay on any supported network.' },
  { Icon: ShieldCheck, title: 'Your keys stay yours', body: 'Every action is approved in your wallet. Railfi never holds funds.' },
]

export function ConnectGate({ message = 'Connect a wallet to send, swap, bridge and manage your Gateway balance.' }: { message?: string }) {
  return (
    <Card className="relative overflow-hidden !p-0">
      <svg className="pointer-events-none absolute inset-0 size-full opacity-70" viewBox="0 0 600 420" preserveAspectRatio="xMaxYMin slice" fill="none" aria-hidden>
        <g stroke="#9ec0ee" strokeOpacity=".15" strokeWidth="1.4">
          <path d="M600 40C470 40 440 150 330 150S190 250 0 250" />
          <path d="M600 66C482 66 452 176 342 176S202 276 0 276" />
          <path d="M600 92C494 92 464 202 354 202S214 302 0 302" strokeOpacity=".09" />
        </g>
        <g stroke="#b4cef0" strokeOpacity=".4" strokeWidth="1.6" strokeLinecap="round" className="rail-flow">
          <path d="M600 40C470 40 440 150 330 150S190 250 0 250" />
          <path d="M600 66C482 66 452 176 342 176S202 276 0 276" strokeOpacity=".26" />
        </g>
        <circle cx="600" cy="40" r="4" fill="#dbe8f9" fillOpacity=".75" />
        <circle cx="600" cy="66" r="3" fill="#9ec0ee" fillOpacity=".65" />
      </svg>

      <div className="relative p-6 sm:p-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 8 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.4, ease: EASE_SMOOTH }}
        >
          <RailfiMark size={54} />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.06, ease: EASE_SMOOTH }}
          className="display mt-6 max-w-lg text-balance text-4xl font-semibold leading-[1.04] tracking-tight sm:text-5xl"
        >
          Move money across chains from one place
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.42, delay: 0.12, ease: EASE_SMOOTH }}
          className="mt-3.5 max-w-md text-pretty text-[15px] leading-relaxed"
          style={{ color: 'var(--muted)' }}
        >
          {message}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.38, delay: 0.18, ease: EASE_SMOOTH }}
          className="mt-7 flex"
        >
          <ConnectKitButton.Custom>
            {({ show }) => (
              <button
                type="button"
                onClick={show}
                className="btn-primary inline-flex min-h-12 items-center justify-center rounded-2xl px-6 text-sm font-semibold"
              >
                Connect Wallet
              </button>
            )}
          </ConnectKitButton.Custom>
        </motion.div>

        <ul className="mt-10 grid gap-3.5 sm:grid-cols-3">
          {POINTS.map(({ Icon, title, body }, i) => (
            <motion.li
              key={title}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.24 + i * 0.06, ease: EASE_SMOOTH }}
              whileHover={{ y: -2 }}
              className="inner group rounded-2xl p-4 transition-colors hover:bg-white/[0.045]"
            >
              <span
                className="inline-flex size-9 items-center justify-center rounded-xl transition-transform duration-200 group-hover:scale-105"
                style={{ background: 'rgba(180,206,240,0.1)' }}
              >
                <Icon className="size-4.5 h-[18px] w-[18px]" style={{ color: 'var(--accent)' }} aria-hidden />
              </span>
              <div className="mt-3.5 text-sm font-semibold" style={{ color: 'var(--ink)' }}>
                {title}
              </div>
              <p className="mt-1 text-xs leading-relaxed text-pretty" style={{ color: 'var(--subtle)' }}>
                {body}
              </p>
            </motion.li>
          ))}
        </ul>
      </div>
    </Card>
  )
}
