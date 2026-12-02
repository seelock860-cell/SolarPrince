import {ArrowUp, Facebook, Instagram, Linkedin, MessageCircle, Phone} from 'lucide-react';
import {COMPANY, buildWhatsAppUrl} from '../data/solarData';
import {BrandMark} from './BrandMark';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  return (
    <footer className="bg-[#061326] text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <a href="#home" aria-label="SolarPrince Home">
              <BrandMark light />
            </a>
            <p className="mt-4 font-display text-sm font-semibold text-[#D9AF52]">
              {COMPANY.slogan}
            </p>
            <p className="mt-2.5 text-sm text-white/70 leading-relaxed max-w-sm">
              {COMPANY.description}
            </p>

            {/* WhatsApp & Social Channels */}
            <div className="mt-6 flex items-center gap-3">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Contact SolarPrince on WhatsApp"
                className="w-10 h-10 rounded-lg bg-[#14532D] hover:bg-[#166534] text-white flex items-center justify-center transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D9AF52]"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="#contact"
                aria-label="Connect with SolarPrince on Facebook"
                className="w-10 h-10 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D9AF52]"
              >
                <Facebook className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="#contact"
                aria-label="Connect with SolarPrince on Instagram"
                className="w-10 h-10 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D9AF52]"
              >
                <Instagram className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="#contact"
                aria-label="Connect with SolarPrince on LinkedIn"
                className="w-10 h-10 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D9AF52]"
              >
                <Linkedin className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-semibold text-white">Quick Links</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/75">
              <li>
                <a href="#home" className="hover:text-[#D9AF52] transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-[#D9AF52] transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#D9AF52] transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#products" className="hover:text-[#D9AF52] transition-colors">
                  Products
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#D9AF52] transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-semibold text-white">Services</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/75">
              <li>
                <a href="#services" className="hover:text-[#D9AF52] transition-colors">
                  Solar Power
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#D9AF52] transition-colors">
                  Electrical Installations
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#D9AF52] transition-colors">
                  Generator Services
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-semibold text-white">Contact</h3>
            <div className="mt-4 space-y-3 text-sm text-white/75">
              <a
                href={COMPANY.phoneHref}
                className="flex items-center gap-2.5 text-white hover:text-[#D9AF52] transition-colors tabular-nums font-medium"
              >
                <Phone className="w-4 h-4 text-[#D9AF52] shrink-0" aria-hidden="true" />
                <span>{COMPANY.phoneDisplay}</span>
              </a>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-[#D9AF52] hover:underline"
              >
                <span>WhatsApp: {COMPANY.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright + Back-to-Top */}
        <div className="mt-12 pt-7 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/60">
            &copy; 2026 SolarPrince. All Rights Reserved.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-white/80 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D9AF52]"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
