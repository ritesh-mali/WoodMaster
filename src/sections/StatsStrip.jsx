import { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';
import { STATS } from '../data/contacts';
import { useReducedMotion } from '../hooks/useReducedMotion';

function AnimatedCounter({ value, suffix }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const reduced = useReducedMotion();
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView || reduced) return undefined;

    let start = null;
    const duration = 1400;
    let frameId;

    const step = (ts) => {
      if (!start) start = ts;
      const progress = Math.min((ts - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * value));
      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [inView, value, reduced]);

  const shownValue = reduced ? value : display;

  return (
    <span ref={ref} className="font-display text-4xl font-bold text-[#2B1D16] sm:text-5xl">
      {shownValue}
      <span className="text-[#B8532B]">{suffix}</span>
    </span>
  );
}

export default function StatsStrip() {
  return (
    <section
      aria-label="Wood Master Furniture Key Statistics"
      className="relative z-10 bg-white pt-4 pb-6"
    >
      <div className="mx-auto -mt-12 max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-4 rounded-2xl border border-[#E8DCCB] bg-white p-6 shadow-[0_14px_38px_rgba(122,75,42,0.12)] sm:p-8 lg:grid-cols-4 lg:gap-8">
          {STATS.map((stat) => (
            <div
              key={stat.id}
              className="flex flex-col items-start border-l border-[#E8DCCB] pl-4 first:border-l-0 first:pl-0 sm:first:border-l sm:first:pl-4"
            >
              <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              <p className="mt-1 text-sm font-semibold text-[#2B1D16] sm:text-base">{stat.label}</p>
              <p className="text-xs text-[#6F5E52]">{stat.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
