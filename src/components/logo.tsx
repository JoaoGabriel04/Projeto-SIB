/** The 2022 mark redrawn: three tiles with S, I and B, and a tile of loose modules. */
export function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} role="img" aria-label="SIB" fill="currentColor">
      <path fillRule="evenodd" d="M7 0h34a7 7 0 0 1 7 7v34a7 7 0 0 1-7 7H7a7 7 0 0 1-7-7V7a7 7 0 0 1 7-7Zm5 10v17h18v5H12v6h24V21H18v-5h18v-6Z" />
      <path fillRule="evenodd" d="M59 0h34a7 7 0 0 1 7 7v34a7 7 0 0 1-7 7H59a7 7 0 0 1-7-7V7a7 7 0 0 1 7-7Zm13.500 10v28h7V10Z" />
      <path fillRule="evenodd" d="M7 52h34a7 7 0 0 1 7 7v34a7 7 0 0 1-7 7H7a7 7 0 0 1-7-7V59a7 7 0 0 1 7-7Zm5 10v28h24V78l-3-2 3-2V62Zm6 5h12v6H18Zm0 12h12v6H18Z" />
      <rect x="52" y="52" width="48" height="12" rx="5" />
      <rect x="65" y="70" width="22" height="12" rx="5" />
      <rect x="52" y="88" width="22" height="12" rx="5" />
      <rect x="78" y="88" width="22" height="12" rx="5" />
    </svg>
  );
}
