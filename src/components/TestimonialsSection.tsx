import {Quote} from 'lucide-react';
import {TESTIMONIAL_TEMPLATES} from '../data/solarData';

export function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="bg-[#F7F4EC] py-20 lg:py-24 border-b border-[#0B1F3A]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#14532D] tracking-wide mb-3">
              Customer Testimonials
            </p>
            <h2
              className="font-display font-bold tracking-tight text-[#0B1F3A] text-balance"
              style={{fontSize: 'clamp(1.75rem, 3vw, 2.4rem)'}}
            >
              Client Feedback &amp; Review Templates
            </h2>
          </div>
          <p className="text-sm text-[#0B1F3A]/70 max-w-md">
            Customizable review slots prepared to showcase genuine customer feedback once client
            testimonials are collected and approved.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-7">
          {TESTIMONIAL_TEMPLATES.map((item) => (
            <article
              key={item.id}
              className="bg-white rounded-2xl border border-[#0B1F3A]/10 p-7 flex flex-col justify-between transition-transform duration-200 hover:-translate-y-1"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-5">
                  <span className="text-xs font-semibold text-[#14532D]">
                    {item.slotLabel}
                  </span>
                  <Quote className="w-5 h-5 text-[#C89B3C]" aria-hidden="true" />
                </div>

                <p className="text-sm sm:text-base text-[#0B1F3A]/80 leading-relaxed">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              <div className="mt-6 pt-5 border-t border-[#0B1F3A]/10">
                <p className="font-display text-sm font-semibold text-[#0B1F3A]">
                  {item.serviceType}
                </p>
                <p className="mt-1 text-xs text-[#0B1F3A]/60">{item.authorLabel}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
