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
      className={`edge-input w-full rounded-lg border border-borderInput bg-bgSurface px-3 py-2 text-13 text-textPrimary placeholder-textPlaceholder outline-none transition-[border-color,box-shadow] focus:border-actionPrimary ${className}`}
      {...props}
    />
  );
}
