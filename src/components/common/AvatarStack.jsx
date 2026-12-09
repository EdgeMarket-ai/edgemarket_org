const AVATAR_TONES = [
  "bg-accentBlue/20 text-accentBlue",
  "bg-accentPurple/20 text-accentPurple",
  "bg-accentOrange/20 text-accentOrange",
  "bg-badgeVerify/20 text-badgeVerify",
];

/** Soft tints for small avatars; opaque colours for large ones, so overlapping circles don't blend. */
const SOLID_TONES = [
  "bg-accentBlue text-white",
  "bg-accentPurple text-white",
  "bg-accentOrange text-white",
  "bg-badgeVerify text-white",
];

const SIZE_CLASSES = {
  md: "h-7 w-7 text-9 ring-2 ring-bgSecondary",
  lg: "h-8 w-8 text-11 ring-2 ring-textSecondary/60",
};

/**
 * Overlapping initials avatars with a "+N" overflow count (e.g. validators on an outcome).
 *
 * initials: string[] — the avatars to draw; total: full head-count (drives the "+N").
 * size "md" (28px) or "lg" (32px, with a light rim so overlapping circles read clearly).
 */
export default function AvatarStack({ initials = [], total, label, size = "md", className = "" }) {
  const extra = Math.max((total ?? initials.length) - initials.length, 0);

  return (
    <span role="img" aria-label={label} className={`inline-flex items-center ${className}`}>
      <span className="flex -space-x-2" aria-hidden="true">
        {initials.map((value, index) => (
          <span
            key={value}
            className={`flex items-center justify-center rounded-full font-semibold ${
              SIZE_CLASSES[size] || SIZE_CLASSES.md
            } ${(size === "lg" ? SOLID_TONES : AVATAR_TONES)[index % AVATAR_TONES.length]}`}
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
