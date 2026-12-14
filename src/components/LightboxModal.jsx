import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, MapPin, X } from 'lucide-react';

export default function LightboxModal({ project, onClose, onPrev, onNext }) {
  useEffect(() => {
    if (!project) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [project, onClose, onPrev, onNext]);

  if (!project) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-[95] flex items-center justify-center bg-[#2B1D16]/75 p-4 backdrop-blur-md"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.94 }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-5xl overflow-hidden rounded-3xl border border-[#E8DCCB] bg-white text-[#2B1D16] shadow-2xl"
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Close lightbox"
            className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-[#E8DCCB] bg-white/90 text-[#2B1D16] shadow hover:bg-[#B8532B] hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={onPrev}
            aria-label="Previous project"
            className="absolute left-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#E8DCCB] bg-white/90 text-[#2B1D16] shadow hover:bg-[#B8532B] hover:text-white"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={onNext}
            aria-label="Next project"
            className="absolute right-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#E8DCCB] bg-white/90 text-[#2B1D16] shadow hover:bg-[#B8532B] hover:text-white"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          <div className="aspect-[16/10] max-h-[70vh] w-full bg-[#FAF6F0]">
            <img
              src={project.image}
              alt={project.title}
              className="h-full w-full object-contain"
            />
          </div>

          <div className="flex flex-col justify-between gap-3 border-t border-[#E8DCCB] bg-white p-5 sm:flex-row sm:items-center sm:px-8">
            <div>
              <span className="rounded-full bg-brand-gradient px-3 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-white">
                {project.category}
              </span>
              <h3 className="mt-2 font-display text-xl font-bold text-[#2B1D16] sm:text-2xl">
                {project.title}
              </h3>
              <p className="mt-1 text-xs text-[#6F5E52]">{project.summary}</p>
            </div>
            <div className="shrink-0 text-left sm:text-right">
              <p className="inline-flex items-center gap-1.5 text-xs font-medium text-[#7A4B2A]">
                <MapPin className="h-3.5 w-3.5 text-[#B8532B]" />
                {project.location}
              </p>
              <p className="mt-0.5 text-xs text-[#6F5E52]">Area: {project.area}</p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
