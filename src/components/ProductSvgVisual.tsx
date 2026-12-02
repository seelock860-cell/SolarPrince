interface ProductSvgVisualProps {
  variant: 'solar-battery' | 'charge-controller' | 'accessories';
}

export function ProductSvgVisual({variant}: ProductSvgVisualProps) {
  return (
    <div className="w-full h-full bg-gradient-to-br from-[#F7F4EC] via-[#FCFBF8] to-[#ECE6D7] flex items-center justify-center p-6">
      {variant === 'solar-battery' && (
        <svg
          viewBox="0 0 240 170"
          className="w-full max-w-[210px] h-auto"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <rect x="38" y="42" width="164" height="96" rx="10" fill="#0B1F3A" />
          <rect x="44" y="48" width="152" height="16" rx="4" fill="#112C50" />
          <rect x="64" y="28" width="24" height="14" rx="3" fill="#C89B3C" />
          <rect x="152" y="28" width="24" height="14" rx="3" fill="#14532D" />
          <rect x="58" y="76" width="124" height="44" rx="6" fill="#1A3C6B" />
          <path
            d="M123 84L113 100H121L117 112L127 96H119L123 84Z"
            fill="#D9AF52"
          />
          <rect x="30" y="138" width="180" height="8" rx="4" fill="#0B1F3A" opacity="0.18" />
        </svg>
      )}

      {variant === 'charge-controller' && (
        <svg
          viewBox="0 0 240 170"
          className="w-full max-w-[210px] h-auto"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <rect x="56" y="24" width="128" height="114" rx="12" fill="#0B1F3A" />
          <rect x="68" y="36" width="104" height="54" rx="6" fill="#14532D" />
          <rect x="78" y="46" width="84" height="24" rx="4" fill="#061326" />
          <path d="M88 58H126M136 58H152" stroke="#D9AF52" strokeWidth="3" strokeLinecap="round" />
          <circle cx="90" cy="108" r="8" fill="#1A3C6B" stroke="#D9AF52" strokeWidth="2" />
          <circle cx="120" cy="108" r="8" fill="#1A3C6B" stroke="#D9AF52" strokeWidth="2" />
          <circle cx="150" cy="108" r="8" fill="#1A3C6B" stroke="#D9AF52" strokeWidth="2" />
          <rect x="72" y="138" width="14" height="12" rx="2" fill="#C89B3C" />
          <rect x="113" y="138" width="14" height="12" rx="2" fill="#14532D" />
          <rect x="154" y="138" width="14" height="12" rx="2" fill="#C89B3C" />
        </svg>
      )}

      {variant === 'accessories' && (
        <svg
          viewBox="0 0 240 170"
          className="w-full max-w-[210px] h-auto"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          {/* Protection Switchgear Box */}
          <rect x="34" y="34" width="82" height="96" rx="8" fill="#0B1F3A" />
          <rect x="46" y="48" width="58" height="32" rx="4" fill="#112C50" />
          <rect x="52" y="56" width="18" height="16" rx="2" fill="#14532D" />
          <rect x="78" y="56" width="18" height="16" rx="2" fill="#C89B3C" />
          <rect x="46" y="92" width="58" height="22" rx="4" fill="#1A3C6B" />
          {/* Solar Cables & Connectors */}
          <path
            d="M134 56H172C184 56 194 66 194 78V116"
            stroke="#14532D"
            strokeWidth="7"
            strokeLinecap="round"
          />
          <path
            d="M134 86H158C167 86 174 93 174 102V116"
            stroke="#C89B3C"
            strokeWidth="7"
            strokeLinecap="round"
          />
          <rect x="126" y="48" width="20" height="16" rx="3" fill="#0B1F3A" />
          <rect x="126" y="78" width="20" height="16" rx="3" fill="#0B1F3A" />
          <rect x="164" y="114" width="40" height="16" rx="3" fill="#0B1F3A" />
        </svg>
      )}
    </div>
  );
}
