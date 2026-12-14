import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Compass, Hammer, Home, Layers, MessageSquareText } from 'lucide-react';
import { useReducedMotion } from '../hooks/useReducedMotion';

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Free Consultation',
    desc: 'Amaan Bhai or Wasim Saifi visits your home in Ravet, Wakad, or Pune for laser measurements and lifestyle discovery.',
    icon: MessageSquareText,
    duration: 'Day 1',
  },
  {
    step: '02',
    title: '3D Design & Estimate',
    desc: 'Receive layout concepts, elevation drawings, and a clear, itemized bill of materials with zero hidden surprises.',
    icon: Compass,
    duration: 'Days 2–4',
  },
  {
    step: '03',
    title: 'Material Selection',
    desc: 'Touch and pick seasoned Burma teak, BWR 710 ply, Hettich channels, acrylics, POP profiles, and fabric swatches in person.',
    icon: Layers,
    duration: 'Days 5–6',
  },
  {
    step: '04',
    title: 'Precision Crafting',
    desc: 'Your furniture and kitchen modules are crafted in our workshop with edge-banding, sanding, and PU/melamine curing.',
    icon: Hammer,
    duration: 'Days 7–22',
  },
  {
    step: '05',
    title: 'Installation & Handover',
    desc: 'Clean, dust-conscious on-site fitting, final alignment check, deep clean, and warranty handover on the promised date.',
    icon: Home,
    duration: 'Days 23–28',
  },
];

export default function ProcessSection() {
  const sectionRef = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 75%', 'end 65%'],
  });
  const lineScaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="process"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#FAF6F0] py-20 text-[#2B1D16] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#B8532B]">
            Transparent Turnkey Workflow
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold text-[#2B1D16] sm:text-5xl">
            From Raw Space to <span className="text-[#B8532B] italic">Dream Home</span>
          </h2>
        </div>

        <div className="relative mt-14">
          {/* Desktop Horizontal Animated Line */}
          <div
            aria-hidden="true"
            className="absolute left-10 right-10 top-8 hidden h-0.5 bg-[#E8DCCB] lg:block"
          >
            <motion.div
              style={{ scaleX: reduced ? 1 : lineScaleX, transformOrigin: 'left center' }}
              className="h-full w-full bg-brand-gradient"
            />
          </div>

          {/* Mobile Vertical Animated Line */}
          <div
            aria-hidden="true"
            className="absolute bottom-6 left-8 top-6 w-0.5 bg-[#E8DCCB] lg:hidden"
          >
            <motion.div
              style={{ scaleY: reduced ? 1 : lineScaleY, transformOrigin: 'top center' }}
              className="h-full w-full bg-brand-gradient"
            />
          </div>

          <div className="grid gap-8 lg:grid-cols-5 lg:gap-5">
            {PROCESS_STEPS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.step}
                  initial={reduced ? false : { opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="relative flex items-start gap-5 pl-2 lg:flex-col lg:items-center lg:pl-0 lg:text-center"
                >
                  <div className="relative z-10 flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-[#E8DCCB] bg-white shadow-[0_12px_28px_rgba(122,75,42,0.12)]">
                    <Icon className="h-6 w-6 text-[#B8532B]" />
                    <span className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-brand-gradient text-[10px] font-bold text-white shadow">
                      {item.step}
                    </span>
                  </div>

                  <div>
                    <span className="inline-block rounded-full border border-[#E8DCCB] bg-white px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#7A4B2A]">
                      {item.duration}
                    </span>
                    <h3 className="mt-2 font-display text-xl font-bold text-[#2B1D16]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-justify text-xs leading-relaxed text-[#6F5E52] lg:[text-align-last:center]">
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
