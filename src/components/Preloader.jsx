import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BUSINESS } from '../data/contacts';
import { useReducedMotion } from '../hooks/useReducedMotion';

export default function Preloader() {
  const reduced = useReducedMotion();
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), reduced ? 200 : 1200);
    return () => clearTimeout(timer);
  }, [reduced]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#FAF6F0] text-[#2B1D16]"
          style={{
            backgroundImage:
              'radial-gradient(circle at 50% 45%, #FBE9DA 0%, #FAF6F0 65%)',
          }}
          aria-label="Loading Wood Master Furniture"
        >
          <div className="relative flex flex-col items-center">
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="mb-5 flex h-20 w-20 items-center justify-center rounded-2xl border border-[#E8DCCB] bg-white shadow-[0_14px_38px_rgba(122,75,42,0.14)]"
            >
              <svg viewBox="0 0 64 64" className="h-12 w-12" fill="none">
                <motion.path
                  d="M11 20L18 44L25 27L32 44L39 20"
                  stroke="#2B1D16"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.68, ease: 'easeInOut' }}
                />
                <motion.path
                  d="M40 44V20L47 32L54 20V44"
                  stroke="url(#preGrad)"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.68, delay: 0.16, ease: 'easeInOut' }}
                />
                <defs>
                  <linearGradient id="preGrad" x1="40" y1="20" x2="54" y2="44" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#B8532B" />
                    <stop offset="1" stopColor="#D4A24C" />
                  </linearGradient>
                </defs>
              </svg>
            </motion.div>

            <motion.div
              initial={{ clipPath: 'inset(0 100% 0 0)' }}
              animate={{ clipPath: 'inset(0 0% 0 0)' }}
              transition={{ duration: 0.72, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="text-center"
            >
              <p className="font-display text-2xl font-bold tracking-wider text-[#2B1D16] sm:text-3xl">
                {BUSINESS.name}
              </p>
              <p className="mt-1 text-xs uppercase tracking-[0.32em] text-[#7A4B2A]">
                {BUSINESS.tagline}
              </p>
            </motion.div>

            <div className="mt-6 h-1 w-48 overflow-hidden rounded-full bg-[#E8DCCB]">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full bg-brand-gradient"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
