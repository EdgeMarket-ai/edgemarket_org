/**
 * Reusable text/email input primitive styled with EdgeMarket semantic input tokens.
 */
export default function Input({
  className = "",
  type = "text",
  ...props
}) {
  return (
    <input
      type={type}
      className={`w-full rounded-lg border border-borderInput bg-bgSurface px-3 py-2 text-13 text-textPrimary placeholder-textPlaceholder outline-none transition-colors focus:border-actionPrimary ${className}`}
      {...props}
    />
  );
}
