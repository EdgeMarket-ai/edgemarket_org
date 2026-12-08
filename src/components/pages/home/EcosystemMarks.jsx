/**
 * Decorative glowing product marks for the ecosystem cards.
 */
export function GatePredictMark({ className = "" }) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="gp-stroke" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="50%" stopColor="#3b82f6" />
          <stop offset="100%" stopColor="#a855f7" />
        </linearGradient>
        <radialGradient id="gp-halo" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.45" />
          <stop offset="60%" stopColor="#6366f1" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#6366f1" stopOpacity="0" />
        </radialGradient>
        <filter id="gp-glow" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <circle cx="60" cy="60" r="58" fill="url(#gp-halo)" />
      <g filter="url(#gp-glow)" fill="none" strokeLinecap="round">
        <path
          d="M84 36 A34 34 0 1 0 94 60 H62"
          stroke="url(#gp-stroke)"
          strokeWidth="14"
        />
        <path
          d="M84 36 A34 34 0 1 0 94 60 H62"
          stroke="#e0f2fe"
          strokeOpacity="0.55"
          strokeWidth="3"
        />
      </g>
      <g fill="#e0f2fe">
        <circle cx="22" cy="34" r="1.2" opacity="0.8" />
        <circle cx="100" cy="88" r="1.4" opacity="0.7" />
        <circle cx="30" cy="96" r="1" opacity="0.6" />
        <circle cx="96" cy="26" r="1" opacity="0.7" />
      </g>
    </svg>
  );
}

export function SignalMark({ className = "" }) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="sg-stroke" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f59e0b" />
          <stop offset="45%" stopColor="#ea580c" />
          <stop offset="75%" stopColor="#ec4899" />
          <stop offset="100%" stopColor="#8b5cf6" />
        </linearGradient>
        <radialGradient id="sg-halo" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ea580c" stopOpacity="0.3" />
          <stop offset="60%" stopColor="#8b5cf6" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0" />
        </radialGradient>
        <filter id="sg-glow" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="3.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <circle cx="60" cy="60" r="58" fill="url(#sg-halo)" />
      <g filter="url(#sg-glow)" fill="none" stroke="url(#sg-stroke)" strokeLinejoin="round">
        <path d="M60 16 L98 38 L98 82 L60 104 L22 82 L22 38 Z" strokeWidth="9" />
        <path
          d="M76 44 H52 a8 8 0 0 0 0 16 H68 a8 8 0 0 1 0 16 H44"
          strokeWidth="6"
          strokeLinecap="round"
        />
      </g>
      <g fill="#fde68a">
        <circle cx="80" cy="44" r="3.5" />
        <circle cx="40" cy="76" r="3.5" />
      </g>
    </svg>
  );
}
