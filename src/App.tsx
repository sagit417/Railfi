import { lazy, Suspense, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useAccount } from 'wagmi'
import { Layout, type TabId } from '@/components/Layout'
import { ConnectGate } from '@/components/ConnectGate'
import { PageSkeleton } from '@/components/ui'
import { useActivity } from '@/lib/activity'
import { readPrefill } from '@/lib/paymentLink'
import { PAGE_VARIANTS } from '@/lib/motion'
import { useActivityWatcher } from '@/hooks/useActivityWatcher'

const Royalties = lazy(() => import('@/pages/Royalties'))
const SendPage = lazy(() => import('@/pages/Send').then((x) => ({ default: x.SendPage })))
const ReceivePage = lazy(() => import('@/pages/Receive').then((x) => ({ default: x.ReceivePage })))
const SwapPage = lazy(() => import('@/pages/Swap').then((x) => ({ default: x.SwapPage })))
const BridgePage = lazy(() => import('@/pages/Bridge').then((x) => ({ default: x.BridgePage })))
const GatewayPage = lazy(() => import('@/pages/Gateway').then((x) => ({ default: x.GatewayPage })))
const ActivityPage = lazy(() => import('@/pages/Activity').then((x) => ({ default: x.ActivityPage })))

export default function App() {
  const { address, isConnected } = useAccount()
  const [prefill,setPrefill] = useState(()=>readPrefill(window.location.search))
  function consumePrefill(){
    setPrefill(undefined)
    const url=new URL(window.location.href)
    for(const k of ['to','token','chain','amount']) url.searchParams.delete(k)
    window.history.replaceState(null,'',url.toString())
  }
  const [tab, setTab] = useState<TabId>('send')
  const entries = useActivity(address)
  useActivityWatcher(address, entries)

  const pendingCount = useMemo(() => entries.filter((e) => e.status === 'pending').length, [entries])

  return (
    <Layout tab={tab} onTab={setTab} pendingCount={pendingCount}>
      <AnimatePresence mode="wait" initial={false}>
        {!isConnected ? (
          <motion.div key="connect-gate" variants={PAGE_VARIANTS} initial="initial" animate="animate" exit="exit">
            <ConnectGate />
          </motion.div>
        ) : (
          <motion.div key={`${tab}:${address?.toLowerCase()}`} variants={PAGE_VARIANTS} initial="initial" animate="animate" exit="exit">
            <Suspense fallback={<PageSkeleton />}>
              {tab === 'send' && <SendPage prefill={prefill} onConsumePrefill={consumePrefill} />}
              {tab === 'royalties' && address && <Royalties key={address} owner={address} />}
              {tab === 'receive' && <ReceivePage />}
              {tab === 'swap' && <SwapPage />}
              {tab === 'bridge' && <BridgePage />}
              {tab === 'gateway' && <GatewayPage />}
              {tab === 'activity' && <ActivityPage onTab={setTab} />}
            </Suspense>
          </motion.div>
        )}
      </AnimatePresence>
    </Layout>
  )
}
