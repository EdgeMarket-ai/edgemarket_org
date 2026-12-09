/**
 * Decorative glowing product mark for Signal.
 */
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
