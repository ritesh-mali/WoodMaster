import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Clock, ShieldCheck, X } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { CONTACTS } from '../data/contacts';

export default function ServiceModal({ service, onClose, onQuote }) {
  const [activeImgIdx, setActiveImgIdx] = useState(0);

  if (!service) return null;

  const images = service.gallery?.length ? service.gallery : [service.image];

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-[90] flex items-center justify-center bg-[#2B1D16]/65 p-4 backdrop-blur-md"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 18 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          onClick={(e) => e.stopPropagation()}
          className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-[#E8DCCB] bg-white text-[#2B1D16] shadow-2xl"
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Close service details"
            className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-[#E8DCCB] bg-white/90 text-[#2B1D16] shadow transition hover:bg-[#B8532B] hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>

          <div className="grid md:grid-cols-12">
            {/* Image Gallery Left */}
            <div className="flex flex-col justify-between bg-[#F3EADD] p-5 md:col-span-6">
              <div className="aspect-[4/3] overflow-hidden rounded-2xl border border-[#E8DCCB]">
                <img
                  src={images[activeImgIdx] || service.image}
                  alt={service.title}
                  className="h-full w-full object-cover"
                />
              </div>
              {images.length > 1 && (
                <div className="mt-3 grid grid-cols-4 gap-2">
                  {images.map((src, idx) => (
                    <button
                      key={src}
                      type="button"
                      onClick={() => setActiveImgIdx(idx)}
                      className={`aspect-video overflow-hidden rounded-lg border-2 transition ${
                        idx === activeImgIdx ? 'border-[#B8532B]' : 'border-transparent opacity-65 hover:opacity-100'
                      }`}
                    >
                      <img src={src} alt={`${service.title} view ${idx + 1}`} className="h-full w-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Content Right */}
            <div className="p-6 sm:p-8 md:col-span-6">
              <span className="inline-block rounded-full bg-[#FBE9DA] px-3 py-1 text-xs font-semibold text-[#B8532B]">
                {service.badge}
              </span>
              <h3 className="mt-3 font-display text-2xl font-bold text-[#2B1D16] sm:text-3xl">
                {service.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#6F5E52]">{service.fullDesc}</p>

              <div className="mt-5 grid grid-cols-2 gap-3 rounded-2xl border border-[#E8DCCB] bg-[#FAF6F0] p-3.5 text-xs">
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-[#D4A24C]" />
                  <div>
                    <p className="text-[#6F5E52]">Typical Timeline</p>
                    <p className="font-semibold text-[#2B1D16]">{service.timeline}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-[#B8532B]" />
                  <div>
                    <p className="text-[#6F5E52]">Warranty</p>
                    <p className="font-semibold text-[#2B1D16]">{service.warranty}</p>
                  </div>
                </div>
              </div>

              <ul className="mt-5 space-y-2.5">
                {service.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5 text-sm text-[#2B1D16]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#B8532B]" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#E8DCCB] pt-5">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onQuote?.(service.title);
                  }}
                  className="inline-flex items-center gap-2 rounded-full bg-brand-gradient px-5 py-3 text-xs font-semibold uppercase tracking-wider text-white shadow-md"
                >
                  <span>Request Quote</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
                <a
                  href={`${CONTACTS[0].whatsappHref}%20Interested%20in%20${encodeURIComponent(service.title)}.`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#7A4B2A] bg-white px-4 py-3 text-xs font-semibold text-[#2B1D16] transition hover:bg-[#FAF6F0]"
                >
                  <FaWhatsapp className="h-4 w-4 text-[#25D366]" />
                  <span>WhatsApp</span>
                </a>
                <Link
                  to={`/services/${service.slug}`}
                  onClick={onClose}
                  className="ml-auto text-xs font-semibold text-[#7A4B2A] underline underline-offset-4 hover:text-[#B8532B]"
                >
                  Full Page
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
