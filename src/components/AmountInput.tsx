import type { Amount } from '@/onchain-money'
import { positiveExactAmount } from '@/lib/quote'
import { TOKENS, type TokenSymbol } from '@/lib/tokens'

/** Preserve invalid input so it cannot silently become a different payment. */
export function sanitizeAmount(raw: string, _decimals: number): string { return raw }

export function AmountInput({
  value,
  onChange,
  symbol,
  balance,
  balanceLabel = 'Balance',
  suffix,
}: {
  value: string
  onChange: (v: string) => void
  symbol: TokenSymbol | 'USDC'
  balance?: Amount
  balanceLabel?: string
  suffix?: string
}) {
  const meta = TOKENS[symbol]
  const decimals = meta.decimals
  const invalid = Boolean(value && !positiveExactAmount(value, decimals))
  return (
    <div className="inner rounded-2xl p-4">
      <div className="flex items-center gap-3">
        <input
          inputMode="decimal"
          aria-label={`Amount in ${symbol}`}
          aria-invalid={invalid}
          value={value}
          onChange={(e) => onChange(sanitizeAmount(e.target.value, decimals))}
          placeholder="0.00"
          className="display w-full min-w-0 bg-transparent text-4xl font-bold tabular-nums outline-none transition-colors placeholder:text-white/20"
        />
        <span
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm font-semibold"
          style={{ background: 'rgba(255,255,255,0.055)', borderColor: 'var(--border)', color: 'var(--ink-2)' }}
        >
          <meta.Icon size={18} variant="branded" />
          {symbol}
        </span>
      </div>
      {invalid && <p role="alert" className="mt-2 text-xs" style={{ color: 'var(--danger)' }}>Enter a positive decimal amount with at most {decimals} decimal places.</p>}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs" style={{ color: 'var(--subtle)' }}>
          {suffix ?? ' '}
        </span>
        <div className="flex items-center gap-2 text-xs tabular-nums">
          <span style={{ color: 'var(--subtle)' }}>
            {balance ? `${balanceLabel}: ${balance.toFixed(decimals > 6 ? 6 : 4)}` : `${balanceLabel} unavailable`}
          </span>
          {balance && (
            <button
              type="button"
              onClick={() => onChange(balance.toString())}
              className="rounded-full border px-2.5 py-0.5 text-[11px] font-semibold transition-all duration-150 hover:bg-white/10 active:scale-95"
              style={{ borderColor: 'rgba(180,206,240,0.28)', color: 'var(--accent)', background: 'rgba(180,206,240,0.08)' }}
            >
              Max
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
