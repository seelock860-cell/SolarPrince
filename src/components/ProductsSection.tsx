import {useState} from 'react';
import {MessageCircle} from 'lucide-react';
import {
  PRODUCTS,
  ProductCategory,
  buildWhatsAppUrl,
} from '../data/solarData';
import {ResilientImage} from './ResilientImage';
import {ProductSvgVisual} from './ProductSvgVisual';

interface ProductsSectionProps {
  onRequestProductQuote: (productName: string) => void;
}

const PRODUCT_FILTERS: {id: ProductCategory; label: string}[] = [
  {id: 'all', label: 'All Products'},
  {id: 'generation-storage', label: 'Generation & Storage'},
  {id: 'control-systems', label: 'Control & Accessories'},
];

export function ProductsSection({onRequestProductQuote}: ProductsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory>('all');

  const visibleProducts =
    selectedCategory === 'all'
      ? PRODUCTS
      : PRODUCTS.filter((product) => product.category === selectedCategory);

  const handleFormQuote = (productName: string) => {
    onRequestProductQuote(productName);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({behavior: 'smooth'});
    }
  };

  return (
    <section id="products" className="bg-[#FCFBF8] py-20 lg:py-28 border-b border-[#0B1F3A]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header + Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#14532D] tracking-wide mb-3">
              Our Products
            </p>
            <h2
              className="font-display font-bold tracking-tight text-[#0B1F3A] text-balance"
              style={{fontSize: 'clamp(1.75rem, 3vw, 2.5rem)'}}
            >
              Solar Equipment &amp; Complete Power Systems
            </h2>
            <p className="mt-4 text-base text-[#0B1F3A]/75 leading-relaxed">
              Explore our range of solar panels, inverters, batteries, charge controllers, and
              protective accessories. Request a custom quote tailored to your power requirements.
            </p>
          </div>

          {/* Interactive Category Filter */}
          <div
            role="group"
            aria-label="Filter products by category"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#ECE6D7]/70 rounded-lg border border-[#0B1F3A]/10 self-start lg:self-auto"
          >
            {PRODUCT_FILTERS.map((filter) => {
              const active = selectedCategory === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setSelectedCategory(filter.id)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D] ${
                    active
                      ? 'bg-[#0B1F3A] text-white shadow-xs'
                      : 'text-[#0B1F3A]/75 hover:text-[#0B1F3A]'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Product Showcase Grid */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {visibleProducts.map((product) => {
            const whatsappHref = buildWhatsAppUrl(
              `Hello SolarPrince, I would like to request a quote and product details for ${product.name}.`
            );

            return (
              <article
                key={product.id}
                className="group bg-white rounded-2xl border border-[#0B1F3A]/10 overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-1"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#F7F4EC]">
                  {product.image ? (
                    <ResilientImage
                      src={product.image}
                      alt={product.imageAlt ?? product.name}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      containerClassName="w-full h-full"
                    />
                  ) : (
                    <ProductSvgVisual variant={product.svgVariant ?? 'accessories'} />
                  )}
                </div>

                <div className="p-6 flex flex-col flex-1">
                  <p className="text-xs font-medium text-[#14532D]">
                    {product.categoryLabel} · SolarPrince Supply
                  </p>
                  <h3 className="mt-1.5 font-display text-xl font-bold text-[#0B1F3A]">
                    {product.name}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#0B1F3A]/75 leading-relaxed flex-1">
                    {product.description}
                  </p>

                  <div className="mt-6 pt-5 border-t border-[#0B1F3A]/10 flex items-center gap-3">
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#14532D] hover:bg-[#0E3B20] rounded-lg transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1F3A]"
                    >
                      <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Request a Quote</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => handleFormQuote(product.name)}
                      className="px-3.5 py-2.5 text-sm font-medium text-[#0B1F3A] border border-[#0B1F3A]/20 hover:bg-[#F7F4EC] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]"
                    >
                      Inquiry
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
