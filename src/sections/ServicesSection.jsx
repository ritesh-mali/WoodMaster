import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Armchair,
  ArrowUpRight,
  BedDouble,
  ChefHat,
  Hammer,
  LampCeiling,
  PaintRoller,
  Ruler,
  Sofa,
  UtensilsCrossed,
} from 'lucide-react';
import { SERVICES } from '../data/services';
import ServiceModal from '../components/ServiceModal';
import { useReducedMotion } from '../hooks/useReducedMotion';

const ICON_MAP = {
  ChefHat,
  Armchair,
  Sofa,
  BedDouble,
  UtensilsCrossed,
  Ruler,
  LampCeiling,
  PaintRoller,
  Hammer,
};

function TiltServiceCard({ service, index, onSelect }) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const reduced = useReducedMotion();
  const Icon = ICON_MAP[service.iconName] || Armchair;

  const handleMouseMove = (e) => {
    if (reduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 7, ry: px * 7 });
  };

  return (
    <motion.article
      initial={reduced ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
      onClick={() => onSelect(service)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(service);
        }
      }}
      style={{
        transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        transition:
          tilt.rx === 0 && tilt.ry === 0
            ? 'transform 0.5s cubic-bezier(0.22, 1, 0.36, 1)'
            : 'transform 0.1s ease-out',
      }}
      className="group relative flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-[#E8DCCB] bg-white shadow-[0_12px_32px_rgba(122,75,42,0.12)] transition-shadow hover:border-[#C79A6B] hover:shadow-[0_20px_48px_rgba(122,75,42,0.18)]"
    >
      <div className="relative h-52 overflow-hidden">
        <img
          src={service.image}
          alt={service.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#2B1D16]/60 via-[#2B1D16]/10 to-transparent" />
        <span className="absolute left-4 top-4 rounded-full border border-[#E8DCCB] bg-white/90 px-3 py-1 text-[11px] font-semibold text-[#7A4B2A] backdrop-blur-md">
          {service.badge}
        </span>
        <div className="absolute bottom-3 left-4 flex items-center gap-2.5 text-white">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-gradient shadow-md">
            <Icon className="h-4 w-4 text-white" />
          </span>
          <span className="text-xs font-medium text-white/95 drop-shadow">{service.priceRange}</span>
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <div className="flex items-center justify-between">
            <h3 className="font-display text-xl font-bold text-[#2B1D16] transition-colors group-hover:text-[#B8532B]">
              {service.title}
            </h3>
            <ArrowUpRight className="h-4 w-4 text-[#7A4B2A] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#B8532B]" />
          </div>
          <p className="mt-2 text-justify text-sm leading-relaxed text-[#6F5E52]">{service.shortDesc}</p>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-[#E8DCCB] pt-3 text-xs font-medium text-[#7A4B2A]">
          <span>{service.timeline}</span>
          <span className="font-semibold text-[#B8532B] group-hover:underline">View Details →</span>
        </div>
      </div>
    </motion.article>
  );
}

export default function ServicesSection({ onSelectServiceForQuote }) {
  const [selectedService, setSelectedService] = useState(null);

  return (
    <section id="services" className="relative bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#B8532B]">
              Turnkey Craftsmanship
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#2B1D16] sm:text-5xl">
              9 Complete Interior &amp; <span className="text-[#B8532B] italic">Woodwork</span> Services
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#6F5E52]">
            From precision factory-finished modular kitchens to POP ceilings, painting, and civil remodeling—all handled under one trusted Ravet roof.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, idx) => (
            <TiltServiceCard
              key={service.id}
              service={service}
              index={idx}
              onSelect={setSelectedService}
            />
          ))}
        </div>
      </div>

      <ServiceModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
        onQuote={(title) => onSelectServiceForQuote?.(title)}
      />
    </section>
  );
}
