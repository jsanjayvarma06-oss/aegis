type AegisMarkProps = { className?: string };

export function AegisMark({ className = "" }: AegisMarkProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className}>
      <path d="M16 3.5 26 7v7.6c0 6.7-4 11.6-10 13.9C10 26.2 6 21.3 6 14.6V7l10-3.5Z" fill="currentColor" opacity=".18" />
      <path d="M16 3.5 26 7v7.6c0 6.7-4 11.6-10 13.9C10 26.2 6 21.3 6 14.6V7l10-3.5Z" stroke="currentColor" strokeWidth="2" />
      <path d="m11.7 16 2.7 2.8 5.9-6.4" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" />
    </svg>
  );
}
