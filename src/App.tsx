import {useState} from 'react';
import {Navbar} from './components/Navbar';
import {Hero} from './components/Hero';
import {AboutSection} from './components/AboutSection';
import {ServicesSection} from './components/ServicesSection';
import {ProductsSection} from './components/ProductsSection';
import {WhyChooseSection} from './components/WhyChooseSection';
import {ProjectsSection} from './components/ProjectsSection';
import {TestimonialsSection} from './components/TestimonialsSection';
import {ContactSection} from './components/ContactSection';
import {Footer} from './components/Footer';
import {FloatingWhatsApp} from './components/FloatingWhatsApp';

export default function App() {
  const [preselectedService, setPreselectedService] = useState('');
  const [preselectedNote, setPreselectedNote] = useState('');

  const handleSelectServiceForContact = (serviceName: string) => {
    setPreselectedService(serviceName);
    setPreselectedNote(`I would like to request information about ${serviceName}.`);
  };

  const handleRequestProductQuote = (productName: string) => {
    setPreselectedService('Product Quote Request');
    setPreselectedNote(`I would like to request a quote for ${productName}.`);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0B1F3A]">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <AboutSection />
        <ServicesSection onSelectServiceForContact={handleSelectServiceForContact} />
        <ProductsSection onRequestProductQuote={handleRequestProductQuote} />
        <WhyChooseSection />
        <ProjectsSection />
        <TestimonialsSection />
        <ContactSection
          preselectedService={preselectedService}
          preselectedNote={preselectedNote}
        />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
