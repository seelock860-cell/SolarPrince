import {useState} from 'react';
import {Check, Gauge, Sun, X, Zap} from 'lucide-react';
import {
  COMPLEMENTARY_SERVICES,
  PRIMARY_SERVICES,
  ServiceItem,
  buildWhatsAppUrl,
} from '../data/solarData';
import {ResilientImage} from './ResilientImage';

interface ServicesSectionProps {
  onSelectServiceForContact: (serviceName: string) => void;
}

function ServiceIcon({iconName}: {iconName: ServiceItem['iconName']}) {
  if (iconName === 'sun') return <Sun className="w-5 h-5 text-[#14532D]" aria-hidden="true" />;
  if (iconName === 'zap') return <Zap className="w-5 h-5 text-[#14532D]" aria-hidden="true" />;
  return <Gauge className="w-5 h-5 text-[#14532D]" aria-hidden="true" />;
}

export function ServicesSection({onSelectServiceForContact}: ServicesSectionProps) {
  const [activeService, setActiveService] = useState<ServiceItem | null>(null);

  const handleContactService = (serviceTitle: string) => {
    setActiveService(null);
    onSelectServiceForContact(serviceTitle);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({behavior: 'smooth'});
    }
  };

  return (
    <section id="services" className="bg-white py-20 lg:py-28 border-b border-[#0B1F3A]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#14532D] tracking-wide mb-3">
            Our Services
          </p>
          <h2
            className="font-display font-bold tracking-tight text-[#0B1F3A] text-balance"
            style={{fontSize: 'clamp(1.75rem, 3vw, 2.5rem)'}}
          >
            Dependable Solar, Electrical &amp; Backup Power Solutions
          </h2>
          <p className="mt-4 text-base text-[#0B1F3A]/75 leading-relaxed">
            Every system is planned and installed for long-term safety, consistent energy output,
            and clean everyday usability across residential, commercial, and industrial properties.
          </p>
        </div>

        {/* 3 Primary Services Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PRIMARY_SERVICES.map((service) => (
            <article
              key={service.id}
              className="group bg-[#FCFBF8] rounded-2xl border border-[#0B1F3A]/10 overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-1"
            >
              <div className="aspect-[4/3] overflow-hidden bg-[#0B1F3A]/5">
                <ResilientImage
                  src={service.image}
                  alt={service.imageAlt}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  containerClassName="w-full h-full"
                />
              </div>

              <div className="p-6 sm:p-7 flex flex-col flex-1">
                <div className="flex items-center justify-between gap-3 mb-3">
                  <span className="text-xs font-semibold text-[#0B1F3A]/60 tabular-nums">
                    {service.number} · Core Service
                  </span>
                  <div className="w-9 h-9 rounded-lg bg-[#14532D]/10 flex items-center justify-center shrink-0">
                    <ServiceIcon iconName={service.iconName} />
                  </div>
                </div>

                <h3 className="font-display text-xl font-bold text-[#0B1F3A]">
                  {service.title}
                </h3>

                <p className="mt-3 text-sm sm:text-base text-[#0B1F3A]/75 leading-relaxed flex-1">
                  {service.shortDescription}
                </p>

                <div className="mt-6 pt-5 border-t border-[#0B1F3A]/10 flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setActiveService(service)}
                    className="flex-1 inline-flex items-center justify-center px-4 py-2.5 text-sm font-semibold text-[#0B1F3A] bg-white border border-[#0B1F3A]/20 hover:border-[#0B1F3A]/40 hover:bg-[#F7F4EC] rounded-lg transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]"
                  >
                    Learn More
                  </button>
                  <button
                    type="button"
                    onClick={() => handleContactService(service.title)}
                    className="flex-1 inline-flex items-center justify-center px-4 py-2.5 text-sm font-semibold text-white bg-[#14532D] hover:bg-[#0E3B20] rounded-lg transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1F3A]"
                  >
                    Contact Us
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Complementary Core Capabilities Strip */}
        <div className="mt-14 pt-12 border-t border-[#0B1F3A]/10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {COMPLEMENTARY_SERVICES.map((item) => (
              <div
                key={item.number}
                className="p-6 rounded-xl bg-[#F7F4EC]/70 border border-[#0B1F3A]/10"
              >
                <span className="font-display text-xs font-semibold text-[#14532D] tabular-nums">
                  {item.number}.
                </span>
                <h3 className="mt-2 font-display text-lg font-bold text-[#0B1F3A]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-[#0B1F3A]/75 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Service Details Modal */}
      {activeService && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#061326]/70 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-modal-title"
          onClick={() => setActiveService(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-xl w-full border border-[#0B1F3A]/15 shadow-xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="aspect-[16/9] overflow-hidden relative bg-[#0B1F3A]">
              <ResilientImage
                src={activeService.image}
                alt={activeService.imageAlt}
                className="w-full h-full object-cover"
                containerClassName="w-full h-full"
              />
              <button
                type="button"
                onClick={() => setActiveService(null)}
                aria-label="Close service details"
                className="absolute top-3 right-3 w-10 h-10 rounded-full bg-[#061326]/80 text-white hover:bg-[#061326] flex items-center justify-center transition-colors focus-visible:outline-2 focus-visible:outline-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              <p className="text-xs font-semibold text-[#14532D] tabular-nums">
                {activeService.number} · SolarPrince Service Scope
              </p>
              <h3
                id="service-modal-title"
                className="mt-1 font-display text-2xl font-bold text-[#0B1F3A]"
              >
                {activeService.title}
              </h3>
              <p className="mt-3 text-sm sm:text-base text-[#0B1F3A]/80 leading-relaxed">
                {activeService.detailedScope}
              </p>

              <ul className="mt-5 space-y-2.5 border-t border-[#0B1F3A]/10 pt-5">
                {activeService.deliverables.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm text-[#0B1F3A]/85">
                    <Check
                      className="w-4 h-4 text-[#14532D] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href={buildWhatsAppUrl(
                    `Hello SolarPrince, I would like more information about ${activeService.title}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center px-5 py-3 text-sm font-semibold text-white bg-[#14532D] hover:bg-[#0E3B20] rounded-lg transition-colors whitespace-nowrap"
                >
                  Chat on WhatsApp
                </a>
                <button
                  type="button"
                  onClick={() => handleContactService(activeService.title)}
                  className="flex-1 inline-flex items-center justify-center px-5 py-3 text-sm font-semibold text-[#0B1F3A] border border-[#0B1F3A]/20 hover:bg-[#F7F4EC] rounded-lg transition-colors whitespace-nowrap"
                >
                  Send Inquiry Form
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
