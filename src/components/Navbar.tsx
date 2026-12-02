import {useEffect, useState} from 'react';
import {Menu, X} from 'lucide-react';
import {BrandMark} from './BrandMark';
import {buildWhatsAppUrl} from '../data/solarData';

const NAV_ITEMS = [
  {label: 'Home', href: '#home'},
  {label: 'About Us', href: '#about'},
  {label: 'Services', href: '#services'},
  {label: 'Products', href: '#products'},
  {label: 'Why Choose Us', href: '#why-choose-us'},
  {label: 'Contact', href: '#contact'},
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeMobile = () => setMobileOpen(false);

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-200 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-[#0B1F3A]/10 shadow-xs'
          : 'bg-white border-b border-[#0B1F3A]/10'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand wordmark */}
        <a
          href="#home"
          onClick={closeMobile}
          className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#14532D] rounded-md shrink-0"
          aria-label="SolarPrince Home"
        >
          <BrandMark />
        </a>

        {/* Zone 2: Single-line navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-7"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#0B1F3A]/80 hover:text-[#14532D] transition-colors whitespace-nowrap shrink-0 relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[1.5px] after:bg-[#14532D] hover:after:w-full after:transition-all after:duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#14532D]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-white bg-[#14532D] hover:bg-[#0E3B20] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1F3A]"
          >
            WhatsApp Us
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#0B1F3A] hover:bg-[#F7F4EC] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-[#0B1F3A]/10 px-4 py-4">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={closeMobile}
                className="px-3 py-3 text-base font-medium text-[#0B1F3A] hover:bg-[#F7F4EC] hover:text-[#14532D] rounded-lg transition-colors"
              >
                {item.label}
              </a>
            ))}
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMobile}
              className="mt-3 inline-flex items-center justify-center px-4 py-3 text-sm font-semibold text-white bg-[#14532D] hover:bg-[#0E3B20] rounded-lg transition-colors"
            >
              Contact Us on WhatsApp
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
