/**
 * Decorative glowing product mark for GatePredict.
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
