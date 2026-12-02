import {CheckCircle2} from 'lucide-react';
import {ASSETS, COMPANY, buildWhatsAppUrl} from '../data/solarData';
import {ResilientImage} from './ResilientImage';

const COMMITMENTS = [
  {
    title: 'Quality Service & Equipment',
    detail:
      'Every component and cable run is selected for durability and steady everyday performance.',
  },
  {
    title: 'Reliable Energy Solutions',
    detail:
      'Dependable solar and backup electrical configurations built to keep homes and businesses powered.',
  },
  {
    title: 'Professional Installations',
    detail:
      'Clean structural mounting, protective circuit design, and safe handover on every site.',
  },
  {
    title: 'Customer Satisfaction & Sustainability',
    detail:
      'Honest system guidance paired with clean, sustainable technology that reduces fuel reliance.',
  },
];

export function AboutSection() {
  return (
    <section id="about" className="bg-[#FCFBF8] py-20 lg:py-28 border-b border-[#0B1F3A]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Left Narrative Column */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-sm font-semibold text-[#14532D] tracking-wide mb-3">
              About SolarPrince
            </p>
            <h2
              className="font-display font-bold tracking-tight text-[#0B1F3A] text-balance"
              style={{fontSize: 'clamp(1.75rem, 3vw, 2.5rem)'}}
            >
              Powering a Brighter and More Sustainable Future.
            </h2>

            <p className="mt-6 text-base text-[#0B1F3A]/80 leading-relaxed">
              {COMPANY.description} From initial load assessment to commissioning, we focus on
              delivering dependable electricity that gives families peace of mind and keeps offices,
              shops, and industrial operations running smoothly.
            </p>

            <p className="mt-4 text-base text-[#0B1F3A]/80 leading-relaxed">
              Clean, dependable power requires more than hardware alone—it demands careful planning,
              safe electrical engineering, and clean installation practices. Whether you need a full
              solar power setup, safe electrical distribution work, or generator support, SolarPrince
              is built around lasting power and practical affordability.
            </p>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6 pt-8 border-t border-[#0B1F3A]/10">
              {COMMITMENTS.map((item) => (
                <div key={item.title} className="flex items-start gap-3">
                  <CheckCircle2
                    className="w-5 h-5 text-[#14532D] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-display text-sm font-semibold text-[#0B1F3A]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm text-[#0B1F3A]/70 leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="inline-flex items-center justify-center px-5 py-3 text-sm font-semibold text-white bg-[#0B1F3A] hover:bg-[#112C50] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]"
              >
                Schedule a Consultation
              </a>
              <a
                href={buildWhatsAppUrl(
                  'Hello SolarPrince, I would like to learn more about your solar and electrical solutions.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-5 py-3 text-sm font-semibold text-[#14532D] border border-[#14532D]/30 hover:bg-[#14532D]/5 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]"
              >
                Ask a Question on WhatsApp
              </a>
            </div>
          </div>

          {/* Right Photographic Column (Stretches cleanly to match narrative height) */}
          <div className="lg:col-span-6 flex">
            <div className="relative w-full min-h-[340px] lg:min-h-0 rounded-2xl overflow-hidden border border-[#0B1F3A]/10 shadow-sm">
              <ResilientImage
                src={ASSETS.aboutSolar}
                alt="Solar panels professionally mounted across a modern building rooftop"
                className="w-full h-full lg:h-full object-cover"
                containerClassName="w-full h-full min-h-[340px]"
              />
              <div
                className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#061326]/90 via-[#061326]/45 to-transparent p-6 sm:p-8"
                aria-hidden="false"
              >
                <p className="text-xs font-medium text-[#D9AF52]">
                  {COMPANY.secondarySlogan}
                </p>
                <p className="mt-1 font-display text-base sm:text-lg font-semibold text-white">
                  Practical clean energy systems tailored for homes, businesses and industries.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
