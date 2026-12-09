import MarketAvatar from "@/components/common/MarketAvatar";

/**
 * Market cell: avatar and question, with an optional category caption.
 * size "sm" | "md" | "lg" sizes the avatar and text; avatarSize overrides just the avatar.
 * avatarVariant is "tinted" (the standard look) or "solid".
 */
export default function MarketQuestion({
  icon,
  question,
  category,
  size = "md",
  avatarSize,
  avatarVariant = "tinted",
  showCategory = false,
}) {
  const textSize = { sm: "text-xs", md: "text-13", lg: "text-sm" }[size] || "text-13";

  return (
    <div className="flex items-center gap-3">
      <MarketAvatar icon={icon} size={avatarSize || size} variant={avatarVariant} />
      <div className="min-w-0">
        <p className={`leading-snug text-textPrimary ${textSize}`}>{question}</p>
        {showCategory && category && (
          <p className="mt-0.5 text-11 text-textSecondary">{category}</p>
        )}
      </div>
    </div>
  );
}
