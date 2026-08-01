/**
 * Tiny plane that flies across a section eyebrow on reveal.
 * Decorative only — aria-hidden, skipped under reduced motion.
 */
export function SectionFlight({ className = "" }: { className?: string }) {
  return (
    <span className={`section-flight ${className}`} aria-hidden>
      <svg viewBox="0 0 24 24" className="section-flight__plane" fill="none">
        <path
          d="M2.5 12.5h7.2L21.5 5l-2.2 7.5 2.2 7.5-11.8-7.5H2.5Z"
          fill="currentColor"
        />
      </svg>
      <span className="section-flight__trail" />
    </span>
  );
}
