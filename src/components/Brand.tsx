import { Link } from 'react-router-dom'

export function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <Link to="/" className="brand" aria-label="Nestline home">
      <span className="brand-mark" aria-hidden="true">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path
            d="M3 11c0-3.3 2.1-5.4 5-5.4s5 2.1 5 5.4"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <circle cx="8" cy="5.2" r="1.4" fill="#7BC4A8" />
        </svg>
      </span>
      {!compact && <span>Nestline</span>}
    </Link>
  )
}
