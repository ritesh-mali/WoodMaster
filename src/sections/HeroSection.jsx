import { Suspense, lazy } from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, MapPin, Move3d, Sparkles } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { BUSINESS, CONTACTS } from '../data/contacts';
import MagneticButton from '../components/MagneticButton';
import { useReducedMotion } from '../hooks/useReducedMotion';

const HeroSofaScene = lazy(() => import('../components/three/HeroSofaScene'));

const HEADLINE_WORDS = ['Crafting', 'Wood.', 'Building', 'Homes.'];

export default function HeroSection() {
  const reduced = useReducedMotion();

  const scrollToQuote = () => {
    const el = document.querySelector('#contact');
    if (el && window.__lenis) {
      window.__lenis.scrollTo(el, { offset: -72, duration: 1.1 });
    } else if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      className="relative flex min-h-[92vh] items-center overflow-hidden bg-[#FAF6F0] pt-28 pb-20 text-[#2B1D16]"
    >
      {/* Soft Ivory & Cream-Peach Studio Glow Backdrop */}
      <div aria-hidden="true" className="bg-noise-subtle pointer-events-none absolute inset-0" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-1/4 h-80 w-80 rounded-full bg-[#FBE9DA]/75 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[2%] top-1/2 h-[460px] w-[460px] -translate-y-1/2 rounded-full blur-[110px] lg:h-[580px] lg:w-[580px] motion-safe:animate-sunbeam-drift"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(251,233,218,0.95) 0%, rgba(241,225,200,0.7) 55%, rgba(250,246,240,0) 100%)',
        }}
      />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-6 lg:px-8">
        {/* Left Editorial Column (Light Ivory Palette) */}
        <div className="z-10 space-y-6 lg:col-span-6">
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="inline-flex items-center gap-2 rounded-full border border-[#E8DCCB] bg-white/95 px-4 py-1.5 text-xs font-medium tracking-wider text-[#7A4B2A] shadow-sm backdrop-blur-md"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#D4A24C]" />
            <span>{BUSINESS.name} · RAVET STUDIO</span>
          </motion.div>

          <h1 className="font-display text-4xl font-bold leading-[1.06] tracking-tight text-[#2B1D16] sm:text-6xl xl:text-[68px]">
            {HEADLINE_WORDS.map((word, idx) => {
              const isHighlight = word === 'Wood.' || word === 'Homes.';
              return (
                <span key={word} className="mr-3 inline-block overflow-hidden align-bottom">
                  <motion.span
                    initial={reduced ? false : { y: '110%', opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{
                      duration: 0.72,
                      delay: 0.12 + idx * 0.1,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={`inline-block ${isHighlight ? 'text-[#B8532B] italic' : ''}`}
                  >
                    {word}
                  </motion.span>
                </span>
              );
            })}
          </h1>

          <motion.p
            initial={reduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.48 }}
            className="max-w-xl text-justify text-base leading-relaxed text-[#6F5E52] sm:text-lg"
          >
            {BUSINESS.subTagline}
          </motion.p>

          <motion.div
            initial={reduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-wrap items-center gap-4 pt-2"
          >
            <MagneticButton
              type="button"
              onClick={scrollToQuote}
              className="rounded-full bg-brand-gradient px-7 py-4 text-sm font-semibold tracking-wide text-white shadow-[0_12px_30px_rgba(184,83,43,0.28)]"
            >
              <span>Get Free Quote</span>
              <ArrowDownRight className="h-4 w-4" />
            </MagneticButton>

            <MagneticButton
              as="a"
              href={CONTACTS[0].whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-[#7A4B2A] bg-white px-7 py-4 text-sm font-semibold text-[#2B1D16] shadow-sm transition hover:bg-[#F3EADD]"
            >
              <FaWhatsapp className="h-4 w-4 text-[#25D366]" />
              <span>WhatsApp Us</span>
            </MagneticButton>
          </motion.div>

          <motion.div
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.75 }}
            className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[#E8DCCB] pt-6 text-xs text-[#6F5E52]"
          >
            <span className="inline-flex items-center gap-1.5 font-medium text-[#2B1D16]">
              <MapPin className="h-3.5 w-3.5 text-[#B8532B]" />
              Opp. Reliance Mall, Mukai Chowk, Ravet
            </span>
            <span className="hidden h-1 w-1 rounded-full bg-[#C79A6B] sm:inline-block" />
            <span>Amaan Bhai: {CONTACTS[0].phone}</span>
            <span className="hidden h-1 w-1 rounded-full bg-[#C79A6B] sm:inline-block" />
            <span>Wasim Saifi: {CONTACTS[1].phone}</span>
          </motion.div>
        </div>

        {/* Right Interactive 3D Sofa Stage (Open Seamless Studio) */}
        <div className="relative h-[380px] w-full sm:h-[460px] lg:col-span-6 lg:h-[540px]">
          <Suspense
            fallback={
              <div className="flex h-full w-full items-center justify-center">
                <div className="flex flex-col items-center gap-3 text-center">
                  <div className="h-10 w-10 animate-spin rounded-full border-2 border-[#E8DCCB] border-t-[#B8532B]" />
                  <p className="text-xs uppercase tracking-widest text-[#7A4B2A]">
                    Loading 3D Sofa...
                  </p>
                </div>
              </div>
            }
          >
            <HeroSofaScene />
          </Suspense>

          <div className="pointer-events-none absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full border border-[#E8DCCB] bg-white/95 px-4 py-1.5 text-[11px] font-medium text-[#2B1D16] shadow-sm backdrop-blur-md">
            <Move3d className="h-3.5 w-3.5 text-[#B8532B]" />
            <span>Drag to rotate 3D Sofa</span>
          </div>
        </div>
      </div>
    </section>
  );
}
