/**
 * Small uppercase cyan label used above section headings.
 */
export default function SectionEyebrow({ children, className = "" }) {
  return (
    <p
      className={`text-11 font-semibold uppercase tracking-widest text-accentCyan ${className}`}
    >
      {children}
    </p>
  );
}
