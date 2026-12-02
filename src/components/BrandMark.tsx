interface BrandMarkProps {
  light?: boolean;
}

export function BrandMark({light = false}: BrandMarkProps) {
  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      <svg
        width="28"
        height="28"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          width="32"
          height="32"
          rx="8"
          fill={light ? '#14532D' : '#0B1F3A'}
        />
        <circle cx="16" cy="16" r="5" fill="#C89B3C" />
        <path
          d="M16 5V8.5M16 23.5V27M5 16H8.5M23.5 16H27M8.22 8.22L10.7 10.7M21.3 21.3L23.78 23.78M23.78 8.22L21.3 10.7M10.7 21.3L8.22 23.78"
          stroke="#C89B3C"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
      <span
        className={`font-display text-lg font-bold tracking-tight ${
          light ? 'text-white' : 'text-[#0B1F3A]'
        }`}
      >
        SolarPrince
      </span>
    </span>
  );
}
