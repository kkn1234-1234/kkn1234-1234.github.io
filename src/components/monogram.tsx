/** KKN in solid letters with parallel diagonals. The first K, with its accent arms, is also the browser icon. */
export function Monogram({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 82 32" className={className} aria-hidden="true">
      <path fill="var(--accent)" d="M3.75 16 15.25 0h8l-11.5 16 11.5 16h-8z" />
      <path
        fill="currentColor"
        d="M0 0h6.5v32H0zM27.75 0h6.5v12.17L43 0h8L39.5 16 51 32h-8l-8.75-12.17V32h-6.5zM55.5 0H62l13.5 18.8V0H82v32h-6.5L62 13.2V32h-6.5z"
      />
    </svg>
  );
}
