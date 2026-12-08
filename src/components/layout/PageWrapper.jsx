/**
 * Base page container providing uniform background, min-height, and vertical flex layout.
 */
export default function PageWrapper({ children, className = "" }) {
  return (
    <div
      className={`min-h-screen flex flex-col bg-bgPrimary text-textPrimary ${className}`}
    >
      {children}
    </div>
  );
}
