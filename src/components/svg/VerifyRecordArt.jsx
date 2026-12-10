/**
 * Glass document seen at an angle: the left edge is nearer (taller) and the right edge recedes, with a
 * folded top-right corner, a visible glass edge behind the face and text lines that follow the perspective.
 *
 * x, y:   top-left corner of the face
 * w:      face width
 * hl, hr: left / right edge heights (hl < hr turns the page away to the left, hl > hr to the right)
 * fold:   size of the folded corner
 * lines:  [{ t (0–1 down the page), length }] text lines; omit for a blank page
 * tone:   "front" (bright) or "back" (dimmer, for pages behind)
 */
function GlassDocument({ x, y, w, hl, hr, fold, lines = [], tone = "front" }) {
  const slant = (hl - hr) / 2;
  const topAt = (px) => y + (slant * (px - x)) / w;
  const bottomAt = (px) => y + hl - (slant * (px - x)) / w;
  const pointAt = (px, t) => topAt(px) + t * (bottomAt(px) - topAt(px));

  const right = x + w;
  const foldTop = { x: right - fold, y: topAt(right - fold) };
  const foldSide = { x: right, y: topAt(right) + fold * 1.15 };
  const crease = { x: foldTop.x, y: foldTop.y + (foldSide.y - topAt(right)) };

  const outline = (dx = 0, dy = 0) =>
    [
      [x, y],
      [foldTop.x, foldTop.y],
      [foldSide.x, foldSide.y],
      [right, bottomAt(right)],
      [x, y + hl],
    ]
      .map(([px, py], index) => `${index ? "L" : "M"}${px + dx} ${py + dy}`)
      .join(" ") + " Z";

  const front = tone === "front";
  // The glass edge shows on the side that turns away from the viewer.
  const edgeX = hl < hr ? -8 : 8;

  return (
    <g strokeLinejoin="round">
      {/* Glass edge: the same outline pushed back, towards the far side. */}
      <path
        d={outline(edgeX, -4)}
        fill="#0f766e"
        fillOpacity={front ? 0.35 : 0.2}
        stroke="#5eead4"
        strokeOpacity={front ? 0.55 : 0.35}
        strokeWidth="1.4"
      />
      <g filter="url(#vr-glow)">
        <path
          d={outline()}
          fill={front ? "url(#vr-doc-front)" : "url(#vr-doc-back)"}
          stroke={front ? "#a7f3d0" : "#5eead4"}
          strokeOpacity={front ? 1 : 0.7}
          strokeWidth={front ? 2.2 : 1.6}
        />
        <path
          d={`M${foldTop.x} ${foldTop.y} L${crease.x} ${crease.y} L${foldSide.x} ${foldSide.y} Z`}
          fill="#6ee7b7"
          fillOpacity={front ? 0.45 : 0.25}
          stroke={front ? "#d1fae5" : "#5eead4"}
          strokeOpacity={front ? 0.95 : 0.6}
          strokeWidth="1.6"
        />
      </g>
      {lines.map((line) => {
        const x1 = x + w * 0.16;
        const x2 = x1 + line.length;
        return (
          <line
            key={line.t}
            x1={x1}
            y1={pointAt(x1, line.t)}
            x2={x2}
            y2={pointAt(x2, line.t)}
            stroke="#d1fae5"
            strokeOpacity="0.9"
            strokeWidth="6.5"
            strokeLinecap="round"
          />
        );
      })}
    </g>
  );
}

/**
 * One glass cube with a padlock on its front face.
 * (x, y) is the front face's top-left corner; s is its edge length.
 */
function LockCube({ x, y, s }) {
  const depth = s * 0.3;
  const lift = s * 0.24;
  const cx = x + s / 2;
  const cy = y + s / 2;

  return (
    <g filter="url(#vr-soft-glow)" strokeLinejoin="round">
      <path
        d={`M${x} ${y} L${x + depth} ${y - lift} H${x + s + depth} L${x + s} ${y} Z`}
        fill="url(#vr-cube-top)"
        stroke="#bfdbfe"
        strokeOpacity="0.85"
        strokeWidth="1.2"
      />
      <path
        d={`M${x + s} ${y} L${x + s + depth} ${y - lift} V${y + s - lift} L${x + s} ${y + s} Z`}
        fill="url(#vr-cube-side)"
        stroke="#93c5fd"
        strokeOpacity="0.75"
        strokeWidth="1.2"
      />
      <rect
        x={x}
        y={y}
        width={s}
        height={s}
        rx={s * 0.08}
        fill="url(#vr-cube-front)"
        stroke="#dbeafe"
        strokeWidth="1.5"
      />
      <path
        d={`M${cx - s * 0.13} ${cy - s * 0.02} v${-s * 0.1} a${s * 0.13} ${s * 0.13} 0 0 1 ${s * 0.26} 0 v${s * 0.1}`}
        fill="none"
        stroke="#eff6ff"
        strokeWidth={s * 0.06}
        strokeLinecap="round"
      />
      <rect
        x={cx - s * 0.2}
        y={cy - s * 0.02}
        width={s * 0.4}
        height={s * 0.3}
        rx={s * 0.05}
        fill="#eff6ff"
        fillOpacity="0.92"
      />
    </g>
  );
}

const FRONT_LINES = [
  { t: 0.36, length: 80 },
  { t: 0.48, length: 66 },
  { t: 0.6, length: 80 },
  { t: 0.72, length: 46 },
];

/**
 * Decorative hero art for Verify a Record: two glass documents turned to the left on a light platform, circled by an
 * orbit and guarded by three padlocked cubes. Scales to its container's width.
 */
export function VerifyRecordArt({ className = "" }) {
  return (
    <svg viewBox="0 0 520 340" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="vr-doc-front" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#6ee7b7" stopOpacity="0.6" />
          <stop offset="50%" stopColor="#10b981" stopOpacity="0.38" />
          <stop offset="100%" stopColor="#0f766e" stopOpacity="0.28" />
        </linearGradient>
        <linearGradient id="vr-doc-back" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#34d399" stopOpacity="0.38" />
          <stop offset="100%" stopColor="#0f766e" stopOpacity="0.16" />
        </linearGradient>
        <linearGradient id="vr-cube-front" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#60a5fa" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#1d4ed8" stopOpacity="0.5" />
        </linearGradient>
        <linearGradient id="vr-cube-top" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#bfdbfe" stopOpacity="0.75" />
          <stop offset="100%" stopColor="#60a5fa" stopOpacity="0.45" />
        </linearGradient>
        <linearGradient id="vr-cube-side" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#2563eb" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#1e3a8a" stopOpacity="0.4" />
        </linearGradient>
        <radialGradient id="vr-halo" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#10b981" stopOpacity="0.4" />
          <stop offset="55%" stopColor="#0ea5e9" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#0ea5e9" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="vr-platform" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#a7f3d0" stopOpacity="0.9" />
          <stop offset="45%" stopColor="#2dd4bf" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#0d9488" stopOpacity="0" />
        </radialGradient>
        <filter id="vr-glow" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="6" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <filter id="vr-soft-glow" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Ambient halo behind the stack. */}
      <ellipse cx="262" cy="190" rx="230" ry="140" fill="url(#vr-halo)" />

      {/* Orbit: back half sits behind the documents. */}
      <path
        d="M44 214 A220 60 -6 0 1 480 166"
        fill="none"
        stroke="#38bdf8"
        strokeOpacity="0.55"
        strokeWidth="1.5"
      />

      {/* Light platform under the stack. */}
      <ellipse cx="258" cy="284" rx="150" ry="34" fill="url(#vr-platform)" opacity="0.55" />
      <g fill="none" stroke="#5eead4" filter="url(#vr-soft-glow)">
        <ellipse cx="258" cy="282" rx="128" ry="24" strokeOpacity="0.75" strokeWidth="1.6" />
        <ellipse cx="258" cy="282" rx="88" ry="15" strokeOpacity="0.9" strokeWidth="2" />
      </g>

      <GlassDocument x={226} y={54} w={118} hl={162} hr={200} fold={34} tone="back" />
      <GlassDocument x={186} y={80} w={120} hl={170} hr={212} fold={38} lines={FRONT_LINES} />

      {/* Orbit: front half passes in front of the documents. */}
      <path
        d="M480 166 A220 60 -6 0 1 44 214"
        fill="none"
        stroke="#7dd3fc"
        strokeOpacity="0.8"
        strokeWidth="1.8"
        filter="url(#vr-soft-glow)"
      />

      <LockCube x={62} y={76} s={46} />
      <LockCube x={420} y={58} s={42} />
      <LockCube x={394} y={216} s={40} />

      {/* Sparkles along the orbit. */}
      <g fill="#e0f2fe" filter="url(#vr-soft-glow)">
        <circle cx="146" cy="250" r="2.6" />
        <circle cx="456" cy="198" r="2.2" />
        <circle cx="116" cy="152" r="1.8" />
        <circle cx="374" cy="120" r="1.6" />
      </g>
    </svg>
  );
}
