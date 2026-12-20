/** KKN, drawn as one set of strokes. */
export function Monogram({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 54 28" fill="none" className={className} aria-hidden="true">
      <path
        d="M3 3V25M14.500 3 3.500 14 15 25M21 3V25M32.500 3 21.500 14 33 25M39 25V3L51 25V3"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </svg>
  );
}
