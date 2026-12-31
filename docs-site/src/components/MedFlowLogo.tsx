export function MedFlowLogo({ className = 'h-9 w-9' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="mfLogoBg" x1="6" y1="4" x2="58" y2="60" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#06b6d4" />
          <stop offset="55%" stopColor="#0284c7" />
          <stop offset="100%" stopColor="#10b981" />
        </linearGradient>
        <linearGradient id="mfLogoDrop" x1="32" y1="12" x2="32" y2="52" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.98" />
          <stop offset="100%" stopColor="#cffafe" stopOpacity="0.88" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="16" fill="url(#mfLogoBg)" />
      <rect x="2" y="2" width="60" height="60" rx="14" stroke="#ffffff" strokeOpacity="0.22" strokeWidth="1.5" />
      <path
        d="M32 11C32 11 17 27.2 17 37.5C17 45.8 23.7 52.5 32 52.5C40.3 52.5 47 45.8 47 37.5C47 27.2 32 11 32 11Z"
        fill="url(#mfLogoDrop)"
        fillOpacity="0.2"
        stroke="url(#mfLogoDrop)"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <path
        d="M15 37.5H24.5L28 30.5L32.5 43.5L36.5 34.5L39.5 37.5H49"
        stroke="#ffffff"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="32" cy="18.5" r="2.2" fill="#a7f3d0" />
    </svg>
  );
}
