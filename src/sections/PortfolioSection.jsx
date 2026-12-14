import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Expand, MapPin } from 'lucide-react';
import { PORTFOLIO_CATEGORIES, PROJECTS } from '../data/projects';
import LightboxModal from '../components/LightboxModal';

export default function PortfolioSection() {
  const [category, setCategory] = useState('All');
  const [lightboxIdx, setLightboxIdx] = useState(null);

  const filtered = useMemo(() => {
    if (category === 'All') return PROJECTS;
    return PROJECTS.filter((p) => p.category === category);
  }, [category]);

  const activeProject = lightboxIdx !== null ? filtered[lightboxIdx] : null;

  return (
    <section id="portfolio" className="bg-[#F3EADD] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#B8532B]">
            Completed Pune &amp; PCMC Homes
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold text-[#2B1D16] sm:text-5xl">
            Curated Project <span className="text-[#B8532B] italic">Portfolio</span>
          </h2>
        </div>

        {/* Category Filter Chips */}
        <div className="mt-8 flex flex-wrap justify-center gap-2">
          {PORTFOLIO_CATEGORIES.map((cat) => {
            const active = cat === category;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setCategory(cat);
                  setLightboxIdx(null);
                }}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                  active
                    ? 'bg-brand-gradient text-white shadow-sm'
                    : 'border border-[#E8DCCB] bg-white text-[#2B1D16] hover:border-[#C79A6B]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Masonry Grid */}
        <div className="mt-10 columns-1 gap-5 space-y-5 sm:columns-2 lg:columns-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, idx) => {
              const heightClass =
                project.aspect === 'tall'
                  ? 'h-80 sm:h-96'
                  : project.aspect === 'wide'
                  ? 'h-60 sm:h-64'
                  : 'h-72';
              return (
                <motion.figure
                  layout
                  key={project.id}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.35 }}
                  onClick={() => setLightboxIdx(idx)}
                  className={`group relative mb-5 break-inside-avoid cursor-pointer overflow-hidden rounded-2xl border border-[#E8DCCB] bg-white shadow-[0_12px_32px_rgba(122,75,42,0.12)] ${heightClass}`}
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#2B1D16]/80 via-[#2B1D16]/15 to-transparent opacity-85 transition group-hover:opacity-95" />

                  <span className="absolute left-3.5 top-3.5 rounded-full border border-[#E8DCCB] bg-white/90 px-3 py-1 text-[11px] font-semibold text-[#7A4B2A] backdrop-blur-md">
                    {project.category}
                  </span>

                  <span className="absolute right-3.5 top-3.5 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#2B1D16] opacity-0 shadow-sm backdrop-blur-md transition group-hover:opacity-100">
                    <Expand className="h-4 w-4" />
                  </span>

                  <figcaption className="absolute bottom-4 left-4 right-4 text-white">
                    <h3 className="font-display text-lg font-bold leading-snug text-white">
                      {project.title}
                    </h3>
                    <p className="mt-1 inline-flex items-center gap-1 text-xs text-[#F1E1C8]">
                      <MapPin className="h-3 w-3 text-[#D4A24C]" />
                      {project.location} · {project.area}
                    </p>
                  </figcaption>
                </motion.figure>
              );
            })}
          </AnimatePresence>
        </div>
      </div>

      <LightboxModal
        project={activeProject}
        onClose={() => setLightboxIdx(null)}
        onPrev={() =>
          setLightboxIdx((i) => (i === 0 ? filtered.length - 1 : i - 1))
        }
        onNext={() =>
          setLightboxIdx((i) => (i === filtered.length - 1 ? 0 : i + 1))
        }
      />
    </section>
  );
}
