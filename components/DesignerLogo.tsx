export function DesignerLogo({ className = "os-brand-logo" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="z-logo-bg" x1="6" y1="4" x2="58" y2="60" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#171e3b" />
          <stop offset="100%" stopColor="#090c1a" />
        </linearGradient>
        <linearGradient id="z-logo-gold" x1="18" y1="46" x2="48" y2="16" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#e59b07" />
          <stop offset="50%" stopColor="#f4bd16" />
          <stop offset="100%" stopColor="#ffe46b" />
        </linearGradient>
      </defs>

      <rect x="2" y="2" width="60" height="60" rx="14" fill="url(#z-logo-bg)" />
      <rect
        x="3.5"
        y="3.5"
        width="57"
        height="57"
        rx="12.5"
        stroke="#38f3ff"
        strokeOpacity="0.52"
        strokeWidth="2"
      />

      <rect x="9" y="9" width="4" height="1.5" fill="#38f3ff" fillOpacity="0.65" />
      <rect x="9" y="9" width="1.5" height="4" fill="#38f3ff" fillOpacity="0.65" />
      <rect x="51" y="53.5" width="4" height="1.5" fill="#f4bd16" fillOpacity="0.7" />
      <rect x="53.5" y="51" width="1.5" height="4" fill="#f4bd16" fillOpacity="0.7" />

      <polygon points="15,15 50,15 43,23 15,23" fill="#ffffff" />
      <polygon points="21,41 49,41 49,49 14,49" fill="#38f3ff" />
      <polygon points="41.5,15 50,15 22.5,49 14,49" fill="url(#z-logo-gold)" />

      <polygon points="32,26.5 36.2,32 32,37.5 27.8,32" fill="#0b0f22" />
      <circle cx="32" cy="32" r="1.45" fill="#ffffff" />

      <rect x="44.5" y="29" width="4.5" height="4.5" rx="1" fill="#ff4ecd" />
      <rect x="15" y="30" width="3.5" height="3.5" rx="0.8" fill="#38f3ff" fillOpacity="0.75" />
    </svg>
  );
}
