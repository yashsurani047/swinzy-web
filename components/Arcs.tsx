/** Thin decorative concentric arcs (uses currentColor). */
export function Arcs({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 1200 600" preserveAspectRatio="xMidYMid slice" className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} fill="none" stroke="currentColor" strokeWidth="1.5">
      {[220, 340, 460, 580].map((r) => <circle key={r} cx="1080" cy="-40" r={r} />)}
      {[160, 280, 400].map((r) => <circle key={r} cx="60" cy="660" r={r} />)}
    </svg>
  );
}
