import { useId } from 'react'

/** Railfi symbol: a railway track running to the horizon, then turning. Two rails, shrinking ties, one route between chains. */
export function RailfiMark({ size = 36 }: { size?: number }) {
  const id = useId()
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden>
      <defs>
        <linearGradient id={id} x1="12" y1="60" x2="52" y2="4" gradientUnits="userSpaceOnUse">
          <stop stopColor="#3f7dff" />
          <stop offset=".55" stopColor="#5fb4ff" />
          <stop offset="1" stopColor="#3ee6c8" />
        </linearGradient>
      </defs>
      <path d="M38.0 58.0 L37.9 57.2 L37.7 56.5 L37.6 55.8 L37.4 55.1 L37.3 54.4 L37.2 53.8 L37.1 53.1 L37.0 52.5 L36.9 51.9 L36.8 51.3 L36.7 50.8 L36.6 50.2 L36.5 49.7 L36.5 49.1 L36.4 48.6 L36.3 48.1 L36.3 47.6 L36.2 47.1 L36.2 46.7 L36.1 46.2 L36.1 45.7 L36.1 45.3 L36.0 44.8 L36.0 44.4 L36.0 43.9 L36.0 43.5 L36.0 43.0 L36.0 42.6 L36.0 42.1 L36.0 41.7 L36.0 41.2 L36.1 40.8 L36.1 40.3 L36.2 39.9 L36.2 39.4 L36.3 38.9 L36.4 38.4 L36.5 38.0 L36.6 37.5 L36.7 37.0 L36.8 36.5 L36.9 35.9 L37.1 35.4 L37.2 34.9 L37.4 34.3 L37.6 33.8 L37.8 33.2 L38.0 32.6 L38.2 32.1 L38.4 31.5 L38.6 30.9 L38.9 30.3 L39.1 29.6 L39.4 29.0 L39.7 28.4 L39.9 27.7 L40.2 27.0 L40.5 26.4 L40.8 25.7 L41.2 25.0 L41.5 24.3 L41.8 23.6 L42.2 22.8 L42.5 22.1 L42.9 21.3 L43.3 20.6 L43.7 19.8 L44.0 19.0 L44.4 18.2 L44.9 17.3 L45.3 16.5 L45.7 15.6 L46.1 14.8 L46.6 13.9 L47.0 13.0 L47.5 12.1 L47.9 11.1 L48.4 10.2 L48.8 9.2 L49.3 8.2" stroke={`url(#${id})`} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
  <path d="M6.0 58.0 L6.2 57.0 L6.3 56.0 L6.5 55.0 L6.7 54.0 L6.9 53.0 L7.1 52.1 L7.3 51.1 L7.5 50.2 L7.7 49.3 L7.9 48.4 L8.2 47.5 L8.5 46.6 L8.7 45.8 L9.0 44.9 L9.3 44.1 L9.6 43.2 L9.9 42.4 L10.2 41.6 L10.5 40.8 L10.9 40.1 L11.2 39.3 L11.6 38.5 L11.9 37.8 L12.3 37.1 L12.7 36.4 L13.1 35.7 L13.5 35.0 L13.9 34.3 L14.3 33.6 L14.7 33.0 L15.2 32.3 L15.6 31.7 L16.1 31.1 L16.5 30.5 L17.0 29.9 L17.4 29.3 L17.9 28.7 L18.4 28.1 L18.8 27.6 L19.3 27.0 L19.8 26.5 L20.3 26.0 L20.8 25.4 L21.3 24.9 L21.8 24.4 L22.3 23.9 L22.8 23.4 L23.3 22.9 L23.8 22.4 L24.4 21.9 L24.9 21.4 L25.4 20.9 L26.0 20.4 L26.5 19.9 L27.0 19.4 L27.6 18.8 L28.1 18.3 L28.7 17.8 L29.3 17.3 L29.8 16.8 L30.4 16.2 L31.0 15.7 L31.6 15.1 L32.2 14.6 L32.8 14.0 L33.4 13.4 L34.0 12.8 L34.6 12.2 L35.3 11.6 L35.9 10.9 L36.5 10.3 L37.2 9.6 L37.8 9.0 L38.5 8.3 L39.2 7.6 L39.9 6.8 L40.6 6.1 L41.3 5.4 L42.0 4.6 L42.7 3.8" stroke={`url(#${id})`} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
  <path d="M7.0 52.4L37.3 54.0" stroke={`url(#${id})`} strokeWidth="3.6" strokeLinecap="round" opacity="0.95" />
  <path d="M10.9 40.1L36.1 46.2" stroke={`url(#${id})`} strokeWidth="3.2" strokeLinecap="round" opacity="0.85" />
  <path d="M16.7 30.2L36.2 39.7" stroke={`url(#${id})`} strokeWidth="2.9" strokeLinecap="round" opacity="0.75" />
  <path d="M23.3 22.9L38.0 32.6" stroke={`url(#${id})`} strokeWidth="2.6" strokeLinecap="round" opacity="0.65" />
  <path d="M29.8 16.8L41.2 25.0" stroke={`url(#${id})`} strokeWidth="2.2" strokeLinecap="round" opacity="0.55" />
  <path d="M36.2 10.7L45.0 17.0" stroke={`url(#${id})`} strokeWidth="1.9" strokeLinecap="round" opacity="0.45" />
    </svg>
  )
}

export function Logo() {
  return (
    <div className="flex items-center gap-2.5" aria-label="Railfi">
      <RailfiMark size={40} />
      <span className="display text-2xl font-bold leading-none" style={{ color: 'var(--ink)' }}>
        Railfi
      </span>
    </div>
  )
}
