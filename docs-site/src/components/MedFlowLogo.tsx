export function MedFlowLogo({ className = 'h-10 w-10' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="mfLogoBg" x1="6" y1="6" x2="58" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#06d6d6" />
          <stop offset="50%" stopColor="#0284c7" />
          <stop offset="100%" stopColor="#10b981" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="16" fill="url(#mfLogoBg)" />
      <rect x="1.5" y="1.5" width="61" height="61" rx="14.5" stroke="#ffffff" strokeOpacity="0.28" strokeWidth="1.5" />
      {/* Bottom-left curved swoosh */}
      <path
        d="M17.5 31C8.5 36.5 6.5 47.5 16.5 52.5C24.5 56.5 36.5 54 44.5 48.5C35.5 52 24.5 52.5 18.5 48.8C12 44.8 12.2 36.5 17.5 31Z"
        fill="#ffffff"
      />
      {/* Precision Infusion Droplet */}
      <path
        d="M28.5 10.5C28.5 10.5 16.5 24.5 16.5 34.5C16.5 41.5 21.8 47 28.5 47C35.2 47 40.5 41.5 40.5 34.5C40.5 24.5 28.5 10.5 28.5 10.5Z"
        stroke="#ffffff"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      {/* ECG Pulse Wave */}
      <path
        d="M15 34.5H22.5L25.5 27.5L29 41L32.2 31.5L34.8 34.5H40"
        stroke="#ffffff"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Tilted Syringe on right */}
      <g transform="translate(46 31) rotate(32)">
        <rect x="-4" y="-12" width="8" height="20" rx="1.6" fill="#0284c7" stroke="#ffffff" strokeWidth="2" />
        <line x1="-1.5" y1="-7" x2="2" y2="-7" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="-1.5" y1="-2.5" x2="2" y2="-2.5" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="-1.5" y1="2" x2="2" y2="2" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="0" y1="-12" x2="0" y2="-17" stroke="#ffffff" strokeWidth="2" />
        <line x1="-4.5" y1="-17" x2="4.5" y2="-17" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="-6" y1="-12" x2="6" y2="-12" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
        <path d="M-2 8L0 15.5L2 8Z" fill="#ffffff" />
      </g>
    </svg>
  );
}

export function MedFlowWordmark() {
  return (
    <div className="flex items-center gap-3">
      <MedFlowLogo className="h-11 w-11 rounded-xl shadow-md shadow-cyan-500/25 transition-transform duration-300 group-hover:scale-105" />
      <div className="relative flex items-baseline pt-2">
        {/* Top curved swoosh + Wi-Fi signal icon above "Flow" */}
        <svg
          viewBox="0 0 120 26"
          fill="none"
          className="pointer-events-none absolute -top-1.5 right-0 h-5 w-28"
          aria-hidden="true"
        >
          <path
            d="M4 23C26 9 62 3 82 10C87 12 85 18 78 21C82 16 80 12 73 10C54 6 26 12 4 23Z"
            fill="#22d3ee"
          />
          <path
            d="M91 9.5C96.5 4.8 105.5 4.8 111 9.5"
            stroke="#22d3ee"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M94.8 14C98.2 11 103.8 11 107.2 14"
            stroke="#22d3ee"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <circle cx="101" cy="18.2" r="2.2" fill="#22d3ee" />
        </svg>

        <span className="text-2xl sm:text-[28px] font-extrabold tracking-tight leading-none text-slate-900 dark:text-white">
          Med
        </span>
        <span className="text-2xl sm:text-[28px] font-extrabold tracking-tight leading-none text-cyan-500 dark:text-cyan-400">
          Fl
        </span>
        {/* Custom "o" with ECG pulse wave inside */}
        <span className="relative inline-flex items-center justify-center mx-[1px] translate-y-[2px]">
          <svg viewBox="0 0 26 26" fill="none" className="h-[22px] w-[22px] sm:h-[24px] sm:w-[24px]" aria-hidden="true">
            <circle cx="13" cy="13" r="9.5" stroke="currentColor" strokeWidth="4.2" className="text-cyan-500 dark:text-cyan-400" />
            <path
              d="M5 13H9.2L11.2 8.5L13.5 17.5L15.6 11.2L17.2 13H21"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-cyan-500 dark:text-cyan-400"
            />
          </svg>
        </span>
        <span className="text-2xl sm:text-[28px] font-extrabold tracking-tight leading-none text-cyan-500 dark:text-cyan-400">
          w
        </span>
      </div>
    </div>
  );
}
