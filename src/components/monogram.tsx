/**
 * Personal mark: an M drawn as one thread of five beads. The last bead is held
 * out of the thread in blue, the idea behind the hero figure.
 */
export function Monogram({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 32" fill="none" className={className} aria-hidden="true">
      <path d="M5 27 10.5 6 18 20 25.5 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <g fill="currentColor">
        <circle cx="5" cy="27" r="3.4" />
        <circle cx="10.5" cy="6" r="3.4" />
        <circle cx="18" cy="20" r="3.4" />
        <circle cx="25.5" cy="6" r="3.4" />
      </g>
      <circle cx="33" cy="27" r="4" fill="#5b7dff" />
    </svg>
  );
}
