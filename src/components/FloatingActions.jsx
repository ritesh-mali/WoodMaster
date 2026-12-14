import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Phone, X } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { CONTACTS } from '../data/contacts';

export default function FloatingActions() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Mobile-only Sticky Bottom Call Now */}
      <div className="fixed bottom-4 left-4 z-[65] flex items-center gap-2 md:hidden">
        <a
          href={CONTACTS[0].telHref}
          className="flex items-center gap-2 rounded-full border border-[#7A4B2A]/40 bg-white px-4 py-3 text-xs font-semibold text-[#2B1D16] shadow-[0_10px_28px_rgba(122,75,42,0.18)]"
        >
          <Phone className="h-4 w-4 text-[#B8532B]" />
          <span>Call Now</span>
        </a>
      </div>

      {/* Floating WhatsApp Widget (Bottom Right) */}
      <div className="fixed bottom-5 right-5 z-[65] flex flex-col items-end gap-3 md:bottom-7 md:right-7">
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.94 }}
              className="w-72 rounded-2xl border border-[#E8DCCB] bg-white p-4 text-[#2B1D16] shadow-[0_20px_50px_rgba(122,75,42,0.2)]"
            >
              <div className="mb-3 flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#B8532B]">
                    Chat on WhatsApp
                  </p>
                  <p className="text-[11px] text-[#6F5E52]">Instant site visit &amp; estimate</p>
                </div>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close WhatsApp menu"
                  className="rounded-lg p-1 text-[#6F5E52] hover:bg-[#F3EADD] hover:text-[#2B1D16]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="space-y-2">
                {CONTACTS.map((c) => (
                  <a
                    key={c.id}
                    href={c.whatsappHref}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between rounded-xl border border-[#E8DCCB] bg-[#FAF6F0] px-3 py-2.5 transition hover:border-[#25D366]/60 hover:bg-[#25D366]/10"
                  >
                    <div>
                      <p className="text-sm font-semibold text-[#2B1D16]">{c.name}</p>
                      <p className="text-[11px] text-[#6F5E52]">{c.displayPhone}</p>
                    </div>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#25D366] text-white">
                      <FaWhatsapp className="h-4 w-4" />
                    </span>
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label="WhatsApp Wood Master Furniture"
          className="group relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_28px_rgba(37,211,102,0.38)] transition hover:scale-105"
        >
          <span className="absolute inset-0 animate-ping rounded-full bg-[#25D366]/35 motion-reduce:hidden" />
          <FaWhatsapp className="relative h-7 w-7" />
        </button>
      </div>
    </>
  );
}
