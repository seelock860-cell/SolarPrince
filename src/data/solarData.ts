export const COMPANY = {
  name: 'SolarPrince',
  fullName: 'SolarPrince Solar & Electrical Services',
  slogan: 'Clean Energy. Better Future.',
  secondarySlogan: 'Reliable Quality. Lasting Power.',
  description:
    'SolarPrince provides reliable, affordable and sustainable solar energy solutions for homes, businesses and industries.',
  phoneDisplay: '0708 122 1489',
  phoneHref: 'tel:+2347081221489',
  whatsappBase: 'https://wa.me/2347081221489',
  defaultWhatsAppMessage:
    "Hello SolarPrince, I'm interested in your solar and electrical services. Please provide more information.",
} as const;

export function buildWhatsAppUrl(customMessage?: string): string {
  const message = customMessage ?? COMPANY.defaultWhatsAppMessage;
  return `${COMPANY.whatsappBase}?text=${encodeURIComponent(message)}`;
}

export const ASSETS = {
  heroSolar: '/src/assets/images/hero_solar_rooftop_1796252035887.jpg',
  aboutSolar: '/src/assets/images/about_solar_installation_1796252036657.jpg',
  electricalBoard: '/src/assets/images/service_electrical_board_1796252036678.jpg',
  generatorUnit: '/src/assets/images/service_generator_unit_1796252036772.jpg',
  inverterBattery: '/src/assets/images/product_inverter_battery_1796252037269.jpg',
  solarPanel: '/src/assets/images/product_solar_panel_1796252037022.jpg',
} as const;

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortDescription: string;
  detailedScope: string;
  deliverables: string[];
  image: string;
  imageAlt: string;
  iconName: 'sun' | 'zap' | 'gauge';
}

export const PRIMARY_SERVICES: ServiceItem[] = [
  {
    id: 'solar-power-solutions',
    number: '01',
    title: 'Solar Power Solutions',
    shortDescription:
      'Efficient solar energy solutions for homes, offices and businesses.',
    detailedScope:
      'Complete design, sizing, and installation of clean solar power systems built around your daily energy requirements, delivering dependable power for residential and commercial spaces.',
    deliverables: [
      'Site assessment and energy load evaluation',
      'Solar System Installation for homes, offices and commercial spaces',
      'Inverter and battery storage integration',
      'Post-installation commissioning and guidance',
    ],
    image: ASSETS.aboutSolar,
    imageAlt: 'Commercial and residential rooftop solar array under daylight',
    iconName: 'sun',
  },
  {
    id: 'electrical-installations',
    number: '02',
    title: 'Electrical Installations',
    shortDescription:
      'Safe, professional and durable electrical installations.',
    detailedScope:
      'Structured electrical wiring, distribution board setups, protective earthing, and changeover integration engineered for long-term safety and dependable everyday operation.',
    deliverables: [
      'Residential and commercial wiring & distribution panels',
      'Surge protection, earthing, and circuit breaker configuration',
      'Automatic and manual changeover switch installations',
      'Electrical fault diagnosis and system upgrades',
    ],
    image: ASSETS.electricalBoard,
    imageAlt: 'Organized commercial electrical distribution panel and metal conduits',
    iconName: 'zap',
  },
  {
    id: 'generator-services',
    number: '03',
    title: 'Generator Services',
    shortDescription:
      'Generator sales, installation and maintenance services.',
    detailedScope:
      'Reliable standby generator supply, professional mounting, integration with hybrid solar or grid power, and scheduled preventative servicing to keep backup power ready when needed.',
    deliverables: [
      'Generator sourcing and capacity guidance',
      'Safe site placement, cabling, and acoustic setup',
      'Hybrid solar-generator integration and changeover wiring',
      'Routine inspection, servicing, and preventive maintenance',
    ],
    image: ASSETS.generatorUnit,
    imageAlt: 'Standby soundproofed power generator installed on a clean concrete pad',
    iconName: 'gauge',
  },
];

export const COMPLEMENTARY_SERVICES = [
  {
    number: '04',
    title: 'Solar System Installation',
    description:
      'Clean rooftop and ground-mount PV installation executed with neat cabling, balanced strings, and protective switchgear.',
  },
  {
    number: '05',
    title: 'Solar Energy Consultation',
    description:
      'Practical energy audits and right-sized system recommendations tailored to your appliances, building layout, and budget.',
  },
  {
    number: '06',
    title: 'Solar Equipment Supply',
    description:
      'Dependable supply of solar panels, inverters, batteries, charge controllers, and protective installation accessories.',
  },
];

export type ProductCategory = 'all' | 'generation-storage' | 'control-systems';

export interface ProductItem {
  id: string;
  name: string;
  category: Exclude<ProductCategory, 'all'>;
  categoryLabel: string;
  description: string;
  image?: string;
  imageAlt?: string;
  svgVariant?: 'solar-battery' | 'charge-controller' | 'accessories';
}

export const PRODUCTS: ProductItem[] = [
  {
    id: 'solar-panels',
    name: 'Solar Panels',
    category: 'generation-storage',
    categoryLabel: 'Generation',
    description:
      'High-efficiency photovoltaic modules engineered for strong sunlight harvesting across residential, office, and industrial rooftops.',
    image: ASSETS.solarPanel,
    imageAlt: 'High-efficiency monocrystalline solar panels mounted at an angle',
  },
  {
    id: 'solar-inverters',
    name: 'Solar Inverters',
    category: 'control-systems',
    categoryLabel: 'Power Conversion',
    description:
      'Pure sine wave and hybrid inverters built to deliver stable AC power and seamless switching between solar, battery, and backup sources.',
    image: ASSETS.inverterBattery,
    imageAlt: 'Wall-mounted hybrid solar inverter and battery storage system',
  },
  {
    id: 'lithium-batteries',
    name: 'Lithium Batteries',
    category: 'generation-storage',
    categoryLabel: 'Energy Storage',
    description:
      'Compact, long-cycle lithium energy storage units designed for fast charging, dependable backup duration, and space-saving installation.',
    image: ASSETS.inverterBattery,
    imageAlt: 'Modern lithium battery energy storage cabinet paired with hybrid inverter',
  },
  {
    id: 'solar-batteries',
    name: 'Solar Batteries',
    category: 'generation-storage',
    categoryLabel: 'Energy Storage',
    description:
      'Deep-cycle tubular and gel solar batteries built for steady energy retention and reliable overnight backup performance.',
    svgVariant: 'solar-battery',
  },
  {
    id: 'charge-controllers',
    name: 'Charge Controllers',
    category: 'control-systems',
    categoryLabel: 'Regulation',
    description:
      'MPPT and PWM solar charge controllers that optimize solar panel charging efficiency while safeguarding battery longevity.',
    svgVariant: 'charge-controller',
  },
  {
    id: 'solar-accessories',
    name: 'Solar Accessories',
    category: 'control-systems',
    categoryLabel: 'Balance of System',
    description:
      'DC/AC breakers, surge protectors, solar cables, MC4 connectors, mounting rails, and combiner boxes for safe installations.',
    svgVariant: 'accessories',
  },
  {
    id: 'complete-solar-systems',
    name: 'Complete Solar Systems',
    category: 'generation-storage',
    categoryLabel: 'Turnkey Packages',
    description:
      'Matched end-to-end solar bundles combining panels, inverter, battery storage, protection gear, and professional installation.',
    image: ASSETS.heroSolar,
    imageAlt: 'Complete residential solar rooftop system illuminated at golden hour',
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    number: '01',
    title: 'Reliable Solutions',
    description:
      'Systems thoughtfully engineered to deliver steady, uninterrupted power for daily living and business operations.',
  },
  {
    number: '02',
    title: 'Quality Equipment',
    description:
      'Carefully sourced panels, inverters, batteries, and electrical protection components built for lasting durability.',
  },
  {
    number: '03',
    title: 'Professional Installation',
    description:
      'Clean, disciplined workmanship with proper cable management, earthing, and safety protection on every project.',
  },
  {
    number: '04',
    title: 'Affordable Energy Solutions',
    description:
      'Practical configurations designed around your actual load so you invest wisely without paying for wasted capacity.',
  },
  {
    number: '05',
    title: 'Customer Satisfaction',
    description:
      'Clear communication from consultation through commissioning, with responsive support whenever you need assistance.',
  },
  {
    number: '06',
    title: 'Sustainable Future',
    description:
      'Quiet, fuel-saving clean energy that lowers dependence on noisy generators and supports a cleaner environment.',
  },
];

export type ProjectCategory =
  | 'all'
  | 'residential'
  | 'commercial'
  | 'inverter'
  | 'battery'
  | 'electrical';

export interface ProjectShowcaseItem {
  id: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  title: string;
  summary: string;
  image: string;
  imageAlt: string;
}

export const PROJECT_SHOWCASE: ProjectShowcaseItem[] = [
  {
    id: 'proj-residential',
    category: 'residential',
    categoryLabel: 'Residential Solar Installation',
    title: 'Modern Home Rooftop Solar Array',
    summary:
      'Illustrative concept showing a flush-mounted residential solar array engineered for clean aesthetics and reliable household power.',
    image: ASSETS.heroSolar,
    imageAlt: 'Illustrative residential rooftop solar installation at sunset',
  },
  {
    id: 'proj-commercial',
    category: 'commercial',
    categoryLabel: 'Commercial Solar Installation',
    title: 'Commercial Building Solar Roof System',
    summary:
      'Illustrative concept demonstrating multi-row commercial solar arrays designed to support daytime office and facility loads.',
    image: ASSETS.aboutSolar,
    imageAlt: 'Illustrative commercial rooftop solar panel array',
  },
  {
    id: 'proj-inverter',
    category: 'inverter',
    categoryLabel: 'Solar Inverter Installation',
    title: 'Wall-Mounted Hybrid Inverter Setup',
    summary:
      'Illustrative concept featuring neat conduit routing and wall-mounted hybrid power conversion hardware.',
    image: ASSETS.inverterBattery,
    imageAlt: 'Illustrative hybrid solar inverter installation on a clean wall',
  },
  {
    id: 'proj-battery',
    category: 'battery',
    categoryLabel: 'Battery Installation',
    title: 'Dedicated Lithium Energy Storage Bank',
    summary:
      'Illustrative concept displaying floor-standing lithium battery storage integrated cleanly alongside inverter switchgear.',
    image: ASSETS.solarPanel,
    imageAlt: 'Illustrative solar photovoltaic modules and storage pairing',
  },
  {
    id: 'proj-electrical',
    category: 'electrical',
    categoryLabel: 'Electrical Installation',
    title: 'Structured Power Distribution Panel',
    summary:
      'Illustrative concept demonstrating labeled circuit breakers, surge protection, and galvanized conduit distribution wiring.',
    image: ASSETS.electricalBoard,
    imageAlt: 'Illustrative electrical distribution board with clean conduit wiring',
  },
];

export interface TestimonialTemplate {
  id: string;
  slotLabel: string;
  serviceType: string;
  quote: string;
  authorLabel: string;
}

export const TESTIMONIAL_TEMPLATES: TestimonialTemplate[] = [
  {
    id: 'review-slot-1',
    slotLabel: 'Sample Review Template 01',
    serviceType: 'Residential Solar & Inverter Setup',
    quote:
      'Placeholder review slot: Ready to feature verified homeowner feedback detailing consultation clarity, neat rooftop installation, and dependable everyday power.',
    authorLabel: 'Homeowner Review Slot — Pending Verified Client Submission',
  },
  {
    id: 'review-slot-2',
    slotLabel: 'Sample Review Template 02',
    serviceType: 'Commercial Electrical & Solar Integration',
    quote:
      'Placeholder review slot: Reserved for verified business client commentary on load sizing, safe distribution panel work, and reduced generator fuel downtime.',
    authorLabel: 'Business Client Slot — Pending Verified Client Submission',
  },
  {
    id: 'review-slot-3',
    slotLabel: 'Sample Review Template 03',
    serviceType: 'Generator & Hybrid Backup Servicing',
    quote:
      'Placeholder review slot: Designed to display genuine customer feedback on generator installation, changeover wiring, and ongoing maintenance reliability.',
    authorLabel: 'Facility Manager Slot — Pending Verified Client Submission',
  },
];

export const FORM_SERVICE_OPTIONS = [
  'Solar Power Solutions',
  'Electrical Installations',
  'Generator Services',
  'Solar System Installation',
  'Solar Energy Consultation',
  'Solar Equipment Supply',
  'Product Quote Request',
] as const;
