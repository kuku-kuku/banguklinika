/** Rodyklė mygtukams ir nuorodoms; pajuda užvedus pelę. */
export default function Arrow({ className = 'h-3.5 w-3.5' }: { className?: string }) {
  return (
    <svg className={`btn-arrow shrink-0 ${className}`} viewBox="0 0 16 16" fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M2 8h11M9 4l4 4-4 4" />
    </svg>
  )
}
