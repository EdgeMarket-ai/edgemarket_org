import MarketAvatar from "@/components/common/MarketAvatar";

/**
 * Market cell: avatar, question and category caption.
 */
export default function MarketQuestion({ icon, question, category, size = "md" }) {
  return (
    <div className="flex items-center gap-3">
      <MarketAvatar icon={icon} size={size} />
      <div className="min-w-0">
        <p className={`leading-snug text-textPrimary ${size === "sm" ? "text-xs" : "text-13"}`}>
          {question}
        </p>
        <p className="mt-0.5 text-11 text-textSecondary">{category}</p>
      </div>
    </div>
  );
}
