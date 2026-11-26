export default function Logo({ className = 'w-10 h-10' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} role="img" aria-label="Mboa Kitchen">
      <rect width="48" height="48" rx="13" fill="#477EEB" />
      <path d="M12 35V18l12 11 12-11v17" fill="none" stroke="#fff" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="24" cy="12" r="2.6" fill="#fff" />
    </svg>
  );
}
