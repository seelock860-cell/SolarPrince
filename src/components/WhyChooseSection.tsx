import {
  Award,
  BadgeDollarSign,
  Leaf,
  ShieldCheck,
  Smile,
  Wrench,
} from 'lucide-react';
import {WHY_CHOOSE_ITEMS} from '../data/solarData';

const ICONS = [ShieldCheck, Award, Wrench, BadgeDollarSign, Smile, Leaf];

export function WhyChooseSection() {
  return (
    <section id="why-choose-us" className="bg-[#0B1F3A] text-white py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#D9AF52] tracking-wide mb-3">
            Our Commitment
          </p>
          <h2
            className="font-display font-bold tracking-tight text-white text-balance"
            style={{fontSize: 'clamp(1.75rem, 3vw, 2.5rem)'}}
          >
            Why Customers Choose SolarPrince
          </h2>
          <p className="mt-4 text-base text-white/75 leading-relaxed">
            Built on dependable engineering, honest system sizing, and clean workmanship that
            delivers lasting value for homes and organizations.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {WHY_CHOOSE_ITEMS.map((item, idx) => {
            const Icon = ICONS[idx % ICONS.length];
            return (
              <div
                key={item.number}
                className="p-7 rounded-2xl bg-[#112C50]/70 border border-white/10 hover:border-[#D9AF52]/40 transition-transform duration-200 hover:-translate-y-1"
              >
                <div className="flex items-center justify-between gap-4 mb-5">
                  <div className="w-11 h-11 rounded-xl bg-[#14532D] border border-white/15 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-[#D9AF52]" aria-hidden="true" />
                  </div>
                  <span className="font-display text-xs font-semibold text-white/50 tabular-nums">
                    {item.number}
                  </span>
                </div>

                <h3 className="font-display text-lg font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm text-white/75 leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
