import {buildWhatsAppUrl} from '../data/solarData';

export function FloatingWhatsApp() {
  return (
    <div className="fixed bottom-5 right-4 sm:bottom-6 sm:right-6 z-40">
      <div className="relative inline-flex items-center">
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full bg-[#25D366] animate-whatsapp-ring pointer-events-none"
        />
        <a
          href={buildWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with SolarPrince on WhatsApp"
          className="relative inline-flex items-center gap-2.5 bg-[#166534] hover:bg-[#14532D] text-white p-3.5 sm:px-5 sm:py-3.5 rounded-full shadow-lg border border-white/25 transition-colors animate-whatsapp-pump focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0B1F3A]"
        >
          <svg
            viewBox="0 0 24 24"
            width="24"
            height="24"
            fill="currentColor"
            aria-hidden="true"
            className="shrink-0"
          >
            <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2ZM12.05 20.16C10.58 20.16 9.11 19.76 7.84 19L7.54 18.82L4.42 19.64L5.25 16.6L5.06 16.29C4.24 14.98 3.81 13.47 3.81 11.91C3.81 7.37 7.5 3.67 12.05 3.67C14.25 3.67 16.32 4.53 17.87 6.08C19.42 7.64 20.28 9.71 20.28 11.91C20.28 16.46 16.58 20.16 12.05 20.16ZM16.56 14C16.31 13.87 15.1 13.28 14.87 13.19C14.64 13.11 14.48 13.07 14.31 13.31C14.15 13.56 13.67 14.12 13.53 14.28C13.39 14.45 13.24 14.47 13 14.34C12.75 14.22 11.95 13.96 11.01 13.12C10.27 12.46 9.78 11.65 9.63 11.4C9.49 11.16 9.62 11.02 9.74 10.9C9.85 10.79 9.99 10.61 10.11 10.46C10.23 10.32 10.28 10.21 10.36 10.05C10.44 9.88 10.4 9.74 10.34 9.61C10.28 9.49 9.78 8.28 9.58 7.79C9.38 7.31 9.18 7.38 9.03 7.37C8.89 7.36 8.72 7.36 8.56 7.36C8.39 7.36 8.13 7.42 7.9 7.67C7.68 7.92 7.04 8.51 7.04 9.72C7.04 10.93 7.92 12.1 8.05 12.26C8.17 12.43 9.79 14.91 12.26 15.98C12.85 16.23 13.31 16.38 13.66 16.5C14.25 16.68 14.79 16.66 15.22 16.59C15.69 16.52 16.68 15.99 16.89 15.42C17.09 14.84 17.09 14.35 17.03 14.24C16.97 14.14 16.81 14.08 16.56 14Z" />
          </svg>
          <span className="font-display text-sm font-semibold whitespace-nowrap hidden sm:inline">
            Chat on WhatsApp
          </span>
        </a>
      </div>
    </div>
  );
}
