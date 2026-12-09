const AVATAR_TONES = [
  "bg-accentBlue/20 text-accentBlue",
  "bg-accentPurple/20 text-accentPurple",
  "bg-accentOrange/20 text-accentOrange",
  "bg-badgeVerify/20 text-badgeVerify",
];

/**
 * Overlapping initials avatars with a "+N" overflow count (e.g. validators on an outcome).
 *
 * initials: string[] — the avatars to draw; total: full head-count (drives the "+N").
 */
export default function AvatarStack({ initials = [], total, label, className = "" }) {
  const extra = Math.max((total ?? initials.length) - initials.length, 0);

  return (
    <span role="img" aria-label={label} className={`inline-flex items-center ${className}`}>
      <span className="flex -space-x-2" aria-hidden="true">
        {initials.map((value, index) => (
          <span
            key={value}
            className={`flex h-7 w-7 items-center justify-center rounded-full text-9 font-semibold ring-2 ring-bgSecondary ${
              AVATAR_TONES[index % AVATAR_TONES.length]
            }`}
          >
            {value}
          </span>
        ))}
      </span>
      {extra > 0 && (
        <span aria-hidden="true" className="ml-1.5 text-11 tabular-nums text-textSecondary">
          +{extra}
        </span>
      )}
    </span>
  );
}
