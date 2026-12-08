/**
 * Standard section wrapper enforcing consistent horizontal and vertical padding.
 */
export default function SectionWrapper({
  children,
  centered = false,
  className = "",
  id,
}) {
  return (
    <section
      id={id}
      className={`w-full px-6 py-16 sm:px-8 sm:py-20 lg:px-12 ${
        centered ? "mx-auto max-w-3xl text-center" : ""
      } ${className}`}
    >
      {children}
    </section>
  );
}
