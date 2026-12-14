import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

export default function ScrollProgress() {
  const [progress, setProgress] = useState(0);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)) : 0;
      setProgress(pct);
      setShowTop(window.scrollY > 520);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    if (window.__lenis) {
      window.__lenis.scrollTo(0, { duration: 1.1 });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <>
      <div
        className="pointer-events-none fixed left-0 right-0 top-0 z-[80] h-[3px] bg-transparent"
        aria-hidden="true"
      >
        <div
          className="h-full bg-brand-gradient transition-[width] duration-75"
          style={{ width: `${progress}%` }}
        />
      </div>

      <AnimatePresence>
        {showTop && (
          <motion.button
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            onClick={scrollToTop}
            aria-label="Back to top"
            className="fixed bottom-24 right-5 z-[60] flex h-11 w-11 items-center justify-center rounded-full border border-[#E8DCCB] bg-white text-[#2B1D16] shadow-[0_10px_28px_rgba(122,75,42,0.16)] backdrop-blur-md transition hover:border-[#B8532B] hover:bg-[#B8532B] hover:text-white md:bottom-24 md:right-7"
          >
            <ArrowUp className="h-4 w-4" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
