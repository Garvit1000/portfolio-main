/* A quick hand underline: one long stroke and a shorter return stroke,
   drawn in one after the other (stroke-dashoffset, like the signature). */
export function Squiggle({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 200 24" fill="none" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <path pathLength="1" d="M4 11.5C46 6.5 110 4.5 196 7.5" />
      <path pathLength="1" d="M22 18C70 13.5 124 12.5 176 14.5" />
    </svg>
  );
}
