import {ArrowRight, MessageCircle, Phone} from 'lucide-react';
import {ASSETS, COMPANY, buildWhatsAppUrl} from '../data/solarData';
import {ResilientImage} from './ResilientImage';

const HERO_PILLARS = [
  {number: '01', title: 'Solar Power Solutions', subtitle: 'Homes, offices & businesses'},
  {number: '02', title: 'Electrical Installations', subtitle: 'Safe & durable wiring'},
  {number: '03', title: 'Generator Services', subtitle: 'Sales, setup & maintenance'},
  {number: '04', title: 'Consultation & Supply', subtitle: 'System sizing & equipment'},
];

export function Hero() {
  return (
    <section id="home" className="relative bg-[#061326] text-white overflow-hidden">
      {/* Full-bleed Hero Visual with Measured Contrast Scrim */}
      <div className="relative min-h-[580px] lg:min-h-[680px] flex items-center">
        <div className="absolute inset-0">
          <ResilientImage
            src={ASSETS.heroSolar}
            alt="Modern residential solar panel installation bathed in warm sunlight"
            loading="eager"
            className="w-full h-full object-cover object-center"
            containerClassName="w-full h-full"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#061326]/95 via-[#0B1F3A]/85 to-[#0B1F3A]/45"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#061326] via-transparent to-[#061326]/35"
            aria-hidden="true"
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-28 w-full">
          <div className="max-w-3xl">
            {/* Clean Unboxed Slogan Line */}
            <p className="text-sm font-medium tracking-wide text-[#D9AF52] mb-5 flex flex-wrap items-center gap-x-3 gap-y-1">
              <span>{COMPANY.slogan}</span>
              <span aria-hidden="true" className="text-white/40">
                ·
              </span>
              <span className="text-white/85">{COMPANY.secondarySlogan}</span>
            </p>

            {/* Primary Headline */}
            <h1
              className="font-display font-extrabold tracking-tight text-white leading-[1.08] text-balance"
              style={{fontSize: 'clamp(2.25rem, 4.3vw, 3.85rem)'}}
            >
              POWER YOUR FUTURE WITH CLEAN ENERGY.
            </h1>

            {/* Supporting Value Proposition */}
            <p className="mt-6 text-base sm:text-lg text-white/85 leading-relaxed max-w-2xl">
              Reliable, affordable and sustainable solar energy solutions designed to give your
              home and business dependable power.
            </p>

            {/* Two Primary Hero Actions */}
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#services"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm sm:text-base font-semibold text-[#061326] bg-[#D9AF52] hover:bg-[#C89B3C] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>Explore Our Services</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-[#166534] hover:bg-[#14532D] border border-white/20 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D9AF52]"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Contact Us on WhatsApp</span>
              </a>
            </div>

            {/* Direct Phone Reference */}
            <div className="mt-8 pt-6 pr-16 sm:pr-0 border-t border-white/15 inline-flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-white/85">
              <Phone className="w-4 h-4 text-[#D9AF52] shrink-0" aria-hidden="true" />
              <span>Direct Consultation &amp; Inquiries:</span>
              <a
                href={COMPANY.phoneHref}
                className="font-display font-semibold text-white hover:text-[#D9AF52] transition-colors tabular-nums"
              >
                {COMPANY.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Full-Width Architectural Capability Strip */}
      <div className="relative z-10 bg-[#0B1F3A] border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
            {HERO_PILLARS.map((pillar) => (
              <div key={pillar.number} className="py-5 sm:px-6 first:sm:pl-0 last:sm:pr-0">
                <div className="flex items-baseline gap-2.5">
                  <span className="font-display text-xs font-semibold text-[#D9AF52] tabular-nums">
                    {pillar.number}.
                  </span>
                  <h2 className="font-display text-sm font-semibold text-white">
                    {pillar.title}
                  </h2>
                </div>
                <p className="mt-1 text-xs text-white/70 pl-6">{pillar.subtitle}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
