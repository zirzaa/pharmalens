export function CapsuleTabletWatermark({ className = '' }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 180 140"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pointer-events-none select-none ${className}`}
    >
      {/* Kapsul miring */}
      <g transform="rotate(-32 76 74)">
        <rect
          x="32"
          y="50"
          width="88"
          height="44"
          rx="22"
          stroke="currentColor"
          strokeWidth="2.5"
        />
        <line x1="76" y1="50" x2="76" y2="94" stroke="currentColor" strokeWidth="2.2" />
        <path
          d="M48 64C48 60 52 57 58 57"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </g>
      {/* Tablet bulat bergaris */}
      <circle cx="132" cy="94" r="30" stroke="currentColor" strokeWidth="2.5" />
      <circle cx="132" cy="94" r="23" stroke="currentColor" strokeWidth="1.2" strokeDasharray="4 4" />
      <line x1="112" y1="74" x2="152" y2="114" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
      {/* Aksen molekul heksagonal tipis */}
      <polygon
        points="146,24 162,33 162,51 146,60 130,51 130,33"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <circle cx="146" cy="42" r="4" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

export function BlisterBottleWatermark({ className = '' }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 180 140"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pointer-events-none select-none ${className}`}
    >
      {/* Blister pack */}
      <rect
        x="22"
        y="46"
        width="72"
        height="76"
        rx="12"
        stroke="currentColor"
        strokeWidth="2.2"
      />
      <circle cx="43" cy="68" r="10" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="73" cy="68" r="10" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="43" cy="100" r="10" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="73" cy="100" r="10" stroke="currentColor" strokeWidth="1.8" />
      {/* Botol obat kecil */}
      <rect x="116" y="28" width="32" height="11" rx="3" stroke="currentColor" strokeWidth="2.2" />
      <path
        d="M119 39V47L106 58V114C106 119.5 110.5 124 116 124H148C153.5 124 158 119.5 158 114V58L145 47V39"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <rect x="114" y="72" width="36" height="30" rx="3" stroke="currentColor" strokeWidth="1.6" />
      <line x1="122" y1="83" x2="142" y2="83" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <line x1="122" y1="92" x2="136" y2="92" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      {/* Cross medis tipis */}
      <path
        d="M84 18V32M77 25H91"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function MetricCardWatermark({ variant = 'molecule', className = '' }) {
  if (variant === 'tablet') {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 80 80"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`pointer-events-none select-none ${className}`}
      >
        <circle cx="46" cy="46" r="24" stroke="currentColor" strokeWidth="2.2" />
        <line x1="30" y1="30" x2="62" y2="62" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <circle cx="46" cy="46" r="17" stroke="currentColor" strokeWidth="1.1" strokeDasharray="3 3" />
      </svg>
    );
  }

  if (variant === 'capsule') {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 80 80"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`pointer-events-none select-none ${className}`}
      >
        <g transform="rotate(-35 44 46)">
          <rect x="18" y="32" width="52" height="26" rx="13" stroke="currentColor" strokeWidth="2.2" />
          <line x1="44" y1="32" x2="44" y2="58" stroke="currentColor" strokeWidth="2" />
        </g>
      </svg>
    );
  }

  if (variant === 'bottle') {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 80 80"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`pointer-events-none select-none ${className}`}
      >
        <rect x="34" y="14" width="24" height="8" rx="2" stroke="currentColor" strokeWidth="2" />
        <path
          d="M36 22V28L26 36V66C26 69.3 28.7 72 32 72H60C63.3 72 66 69.3 66 66V36L56 28V22"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <rect x="34" y="44" width="24" height="16" rx="2" stroke="currentColor" strokeWidth="1.4" />
      </svg>
    );
  }

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pointer-events-none select-none ${className}`}
    >
      <polygon
        points="46,16 66,28 66,52 46,64 26,52 26,28"
        stroke="currentColor"
        strokeWidth="2"
      />
      <circle cx="46" cy="40" r="10" stroke="currentColor" strokeWidth="1.6" />
      <line x1="14" y1="60" x2="26" y2="52" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <line x1="66" y1="28" x2="76" y2="21" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}
