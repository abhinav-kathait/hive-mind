import { useId } from 'react'

function HiveMindLogo({ size = 28, className = '', showGlow = false }) {
  const uid = useId().replace(/:/g, '')
  const bgId = `hm-bg-${uid}`
  const redId = `hm-red-${uid}`
  const coreId = `hm-core-${uid}`

  return (
    <span
      className={`relative inline-flex shrink-0 items-center justify-center ${className}`}
      style={{ width: size, height: size }}
    >
      {showGlow && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-xl bg-red-500/30 blur-md"
        />
      )}
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={bgId} x1="8" y1="6" x2="56" y2="58" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#1b090c" />
            <stop offset="100%" stopColor="#070709" />
          </linearGradient>
          <linearGradient id={redId} x1="16" y1="12" x2="48" y2="52" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#f87171" />
            <stop offset="50%" stopColor="#ef4444" />
            <stop offset="100%" stopColor="#b91c1c" />
          </linearGradient>
          <linearGradient id={coreId} x1="24" y1="22" x2="40" y2="42" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#fecaca" />
          </linearGradient>
        </defs>
        <rect
          x="2"
          y="2"
          width="60"
          height="60"
          rx="16"
          fill={`url(#${bgId})`}
          stroke="#ef4444"
          strokeOpacity="0.4"
          strokeWidth="2"
        />
        <path
          d="M32 11L49 20.8V43.2L32 53L15 43.2V20.8L32 11Z"
          stroke={`url(#${redId})`}
          strokeWidth="3.2"
          strokeLinejoin="round"
          fill="#ef4444"
          fillOpacity="0.09"
        />
        <path
          d="M23.5 23V41M40.5 23V41M23.5 32H40.5"
          stroke={`url(#${coreId})`}
          strokeWidth="3.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="32" cy="11" r="2.5" fill="#ef4444" />
        <circle cx="49" cy="20.8" r="2.3" fill="#ef4444" />
        <circle cx="49" cy="43.2" r="2.3" fill="#ef4444" />
        <circle cx="32" cy="53" r="2.5" fill="#ef4444" />
        <circle cx="15" cy="43.2" r="2.3" fill="#ef4444" />
        <circle cx="15" cy="20.8" r="2.3" fill="#ef4444" />
        <circle cx="32" cy="32" r="3" fill="#ef4444" />
      </svg>
    </span>
  )
}

export default HiveMindLogo
