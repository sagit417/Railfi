import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2, Loader2, XCircle } from 'lucide-react'
import type { Address } from 'viem'
import type { ResolvedRecipient } from '@/hooks/useRecipient'
import { EASE_SMOOTH } from '@/lib/motion'

export function shortAddress(addr: string): string {
  return `${addr.slice(0, 6)}…${addr.slice(-4)}`
}

export function RecipientInput({
  value,
  onChange,
  resolved,
  self,
  placeholder = '0x… or name.eth (Sepolia ENS)',
}: {
  value: string
  onChange: (v: string) => void
  resolved: ResolvedRecipient
  self?: Address
  placeholder?: string
}) {
  return (
    <div>
      <div className="inner flex items-center gap-2 rounded-2xl px-4">
        <input
          aria-label="Recipient address or ENS name"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          spellCheck={false}
          autoCapitalize="off"
          autoCorrect="off"
          className="mono min-h-12 w-full min-w-0 bg-transparent text-sm outline-none placeholder:text-white/25"
        />
        {self && (
          <button
            type="button"
            onClick={() => onChange(self)}
            className="shrink-0 rounded-full border px-3 py-1 text-xs font-semibold transition-all duration-150 hover:bg-white/10 active:scale-95"
            style={{ borderColor: 'rgba(180,206,240,0.28)', color: 'var(--accent)', background: 'rgba(180,206,240,0.08)' }}
          >
            Me
          </button>
        )}
      </div>
      <div className="mt-1.5 min-h-5 overflow-hidden text-xs" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          {resolved.status === 'resolving' && (
            <motion.span
              key="resolving"
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 4 }}
              transition={{ duration: 0.16, ease: EASE_SMOOTH }}
              className="inline-flex items-center gap-1.5"
              style={{ color: 'var(--subtle)' }}
            >
              <Loader2 className="size-3 animate-spin" aria-hidden /> Resolving {resolved.ensName}…
            </motion.span>
          )}
          {resolved.status === 'resolved' && resolved.address && (
            <motion.span
              key="resolved"
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 4 }}
              transition={{ duration: 0.16, ease: EASE_SMOOTH }}
              className="inline-flex items-center gap-1.5"
              style={{ color: 'var(--success)' }}
            >
              <CheckCircle2 className="size-3" aria-hidden />
              {resolved.ensName ? `${resolved.ensName} → ` : 'Valid address · '}
              <span className="mono">{shortAddress(resolved.address)}</span>
            </motion.span>
          )}
          {(resolved.status === 'invalid' || resolved.status === 'not-found') && (
            <motion.span
              key="invalid"
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 4 }}
              transition={{ duration: 0.16, ease: EASE_SMOOTH }}
              className="inline-flex items-center gap-1.5"
              style={{ color: 'var(--danger)' }}
            >
              <XCircle className="size-3" aria-hidden /> {resolved.hint}
            </motion.span>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
