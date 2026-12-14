import { useCallback } from 'react';
import { motion } from 'framer-motion';
import CurvedDivider from '../components/CurvedDivider';
import HeroSection from '../sections/HeroSection';
import StatsStrip from '../sections/StatsStrip';
import ServicesSection from '../sections/ServicesSection';
import Showcase3DSection from '../sections/Showcase3DSection';
import KitchenSpotlightSection from '../sections/KitchenSpotlightSection';
import BeforeAfterSection from '../sections/BeforeAfterSection';
import PortfolioSection from '../sections/PortfolioSection';
import ProcessSection from '../sections/ProcessSection';
import WhyChooseUsSection from '../sections/WhyChooseUsSection';
import TestimonialsSection from '../sections/TestimonialsSection';
import ContactSection from '../sections/ContactSection';

export default function HomePage({ selectedService, onSelectService }) {
  const handleQuoteJump = useCallback(
    (serviceTitle) => {
      onSelectService?.(serviceTitle);
      setTimeout(() => {
        const el = document.querySelector('#contact');
        if (el && window.__lenis) {
          window.__lenis.scrollTo(el, { offset: -72, duration: 1.05 });
        } else if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 60);
    },
    [onSelectService]
  );

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
    >
      <HeroSection />
      <CurvedDivider fill="#FFFFFF" className="bg-[#FAF6F0]" />
      <StatsStrip />
      <ServicesSection onSelectServiceForQuote={handleQuoteJump} />
      <CurvedDivider fill="#F3EADD" className="bg-white" />
      <Showcase3DSection onSelectServiceForQuote={handleQuoteJump} />
      <CurvedDivider fill="#FAF6F0" className="bg-[#F3EADD]" />
      <KitchenSpotlightSection onSelectServiceForQuote={handleQuoteJump} />
      <CurvedDivider fill="#FFFFFF" className="bg-[#FAF6F0]" />
      <BeforeAfterSection />
      <CurvedDivider fill="#F3EADD" className="bg-white" />
      <PortfolioSection />
      <CurvedDivider fill="#FAF6F0" className="bg-[#F3EADD]" />
      <ProcessSection />
      <CurvedDivider fill="#FFFFFF" className="bg-[#FAF6F0]" />
      <WhyChooseUsSection />
      <CurvedDivider fill="#F3EADD" className="bg-white" />
      <TestimonialsSection />
      <CurvedDivider fill="#FAF6F0" className="bg-[#F3EADD]" />
      <ContactSection preselectedService={selectedService} />
      <CurvedDivider fill="#2A1B14" className="bg-[#FAF6F0]" />
    </motion.main>
  );
}
