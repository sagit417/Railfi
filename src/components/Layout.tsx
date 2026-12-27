import type { ReactNode } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ConnectKitButton } from 'connectkit'
import { ChartPie, Activity, ArrowLeftRight, ArrowUpRight, Landmark, QrCode, Repeat2 } from 'lucide-react'
import { clsx } from 'clsx'
import { useAccount } from 'wagmi'
import { railChain } from '@/lib/chains'
import { EASE_SMOOTH, SPRING_PILL } from '@/lib/motion'
import { useWalletLock } from '@/lib/walletLock'
import { Logo } from './Logo'
import { Notice } from './ui'

export type TabId = 'royalties' | 'send' | 'receive' | 'swap' | 'bridge' | 'gateway' | 'activity'

const TABS: { id: TabId; label: string; Icon: typeof Activity }[] = [
  { id: 'send', label: 'Send', Icon: ArrowUpRight },
  { id: 'receive', label: 'Receive', Icon: QrCode },
  { id: 'royalties', label: 'Royalties', Icon: ChartPie },
  { id: 'swap', label: 'Swap', Icon: Repeat2 },
  { id: 'bridge', label: 'Bridge', Icon: ArrowLeftRight },
  { id: 'gateway', label: 'Gateway', Icon: Landmark },
  { id: 'activity', label: 'Activity', Icon: Activity },
]

export function Layout({
  tab,
  onTab,
  pendingCount = 0,
  children,
}: {
  tab: TabId
  onTab: (t: TabId) => void
  pendingCount?: number
  children: ReactNode
}) {
  const { isConnected, chainId } = useAccount()
  const current = railChain(chainId)
  const lock = useWalletLock()

  return (
    <>
      <div className="ambient-bg" aria-hidden>
        <div className="ambient-orb ambient-orb-1" />
        <div className="ambient-orb ambient-orb-2" />
        <div className="ambient-orb ambient-orb-3" />
      </div>

      <div className="mx-auto min-h-dvh w-full max-w-[960px] px-4 pb-24 pt-5 sm:px-6 sm:pt-7">
        <motion.header
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: EASE_SMOOTH }}
          className="flex items-center justify-between gap-3"
        >
          <Logo />
          <div className="flex items-center gap-2">
            <AnimatePresence mode="wait">
              {isConnected && current && (
                <motion.span
                  key={current.id}
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  transition={{ duration: 0.2, ease: EASE_SMOOTH }}
                  className="inner hidden items-center gap-1.5 rounded-full px-3 py-2 text-xs font-semibold sm:inline-flex"
                >
                  <current.Icon size={14} variant="branded" />
                  {current.name}
                </motion.span>
              )}
            </AnimatePresence>
            <ConnectKitButton showBalance={false} />
          </div>
        </motion.header>

        <motion.nav
          aria-label="Sections"
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.05, ease: EASE_SMOOTH }}
          className="mt-5"
        >
          <div className="inner no-scrollbar overflow-x-auto rounded-2xl p-1.5">
            <ul className="flex min-w-max snap-x snap-mandatory gap-1 lg:min-w-0">
            {TABS.map(({ id, label, Icon }) => {
              const active = id === tab
              const showPending = id === 'activity' && pendingCount > 0
              return (
                <li key={id} className="flex-1 snap-start">
                  <button
                    type="button"
                    onClick={() => onTab(id)}
                    aria-current={active ? 'page' : undefined}
                    className={clsx(
                      'relative flex min-h-11 w-full items-center justify-center gap-1.5 rounded-xl px-3 text-sm font-semibold transition-colors duration-200 active:scale-[0.98]',
                      !active && 'hover:bg-white/[0.045]',
                    )}
                    style={{ color: active ? 'var(--accent-ink)' : 'var(--muted)' }}
                  >
                    {active && (
                      <motion.span
                        layoutId="activeNavTab"
                        transition={SPRING_PILL}
                        className="absolute inset-0 rounded-xl"
                        style={{
                          background: 'var(--accent-grad)',
                          boxShadow: 'inset 0 1px 0 rgba(255,255,255,.65), 0 8px 18px -8px rgba(143,179,226,.85)',
                        }}
                        aria-hidden
                      />
                    )}
                    <span className="relative z-10 inline-flex items-center gap-1.5 whitespace-nowrap">
                      <Icon className="size-4" aria-hidden />
                      {label}
                      {showPending && (
                        <span
                          className="inline-flex min-w-[18px] items-center justify-center rounded-full px-1.5 py-0.5 text-[10px] font-bold leading-none tabular-nums"
                          style={{
                            background: active ? 'rgba(7,16,30,0.22)' : 'rgba(236,201,119,0.22)',
                            color: active ? '#07101e' : 'var(--warn)',
                          }}
                          aria-label={`${pendingCount} pending`}
                        >
                          {pendingCount}
                        </span>
                      )}
                    </span>
                  </button>
                </li>
              )
            })}
            </ul>
          </div>
        </motion.nav>

        <AnimatePresence initial={false}>
          {lock.busy && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.22, ease: EASE_SMOOTH }}
              className="overflow-hidden"
            >
              <div className="pt-4" role="status" aria-live="polite">
                <Notice tone="warn">
                  {lock.label} is waiting for your wallet. Open your wallet to approve or reject it. Other actions are paused until it finishes.
                </Notice>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <main className={clsx('mt-5',tab !== 'royalties' && 'mx-auto max-w-[720px]')}>{children}</main>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.45, delay: 0.15 }}
          className="mt-10 text-center text-xs leading-relaxed text-pretty"
          style={{ color: 'var(--subtle)' }}
        >
          Your keys stay in your wallet and Railfi never holds your funds. It runs on testnets only: get test funds at{' '}
          <a
            href="https://faucet.circle.com"
            target="_blank"
            rel="noopener noreferrer"
            className="underline decoration-white/25 underline-offset-2 transition-colors hover:text-white"
          >
            faucet.circle.com
          </a>
          .
        </motion.p>
      </div>
    </>
  )
}
