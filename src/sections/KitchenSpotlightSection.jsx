import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check, Layers, ShieldCheck, SlidersHorizontal, Sparkles } from 'lucide-react';
import { IMAGES } from '../data/images';
import { useReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

const KITCHEN_CHAPTERS = [
  {
    id: 'soft-close',
    eyebrow: '01 · Precision Motion',
    title: 'German Soft-Close Hardware',
    desc: 'Hettich & Blum tandem drawers, magic corners, and hydraulic lift-ups rated for 80,000+ effortless cycles—zero slamming, ever.',
    image: IMAGES.kitchenSpotlight[0],
    icon: SlidersHorizontal,
    spec: '45kg Load Rated Channels',
  },
  {
    id: 'marine-ply',
    eyebrow: '02 · Monsoon-Proof Core',
    title: 'BWR 710 Marine Grade Plywood',
    desc: 'Boiling-water resistant calibrated core boards edge-banded with 2mm PVC on automated presses to seal out Pune monsoon humidity.',
    image: IMAGES.kitchenSpotlight[1],
    icon: Layers,
    spec: 'Termite & Borer Treated',
  },
  {
    id: 'finishes',
    eyebrow: '03 · Tactile Surfaces',
    title: 'Acrylic, Matte PU & Veneer Finishes',
    desc: 'Choose mirror-sheen anti-scratch acrylic, velvety matte polyurethane, or warm fluted Burma teak veneers paired with quartz counters.',
    image: IMAGES.kitchenSpotlight[2],
    icon: Sparkles,
    spec: '180+ Curated Color Swatches',
  },
  {
    id: 'warranty',
    eyebrow: '04 · Built For Decades',
    title: '10-Year Structural & Service Warranty',
    desc: 'Dedicated post-installation alignment checks and direct Ravet workshop support—backed by Amaan Bhai & Wasim Saifi personally.',
    image: IMAGES.kitchenSpotlight[3],
    icon: ShieldCheck,
    spec: '25–30 Day Turnkey Handover',
  },
];

export default function KitchenSpotlightSection({ onSelectServiceForQuote }) {
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const chapterRefs = useRef([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced || !sectionRef.current) return undefined;

    const mm = gsap.matchMedia();
    mm.add('(min-width: 1024px)', () => {
      const ctx = gsap.context(() => {
        chapterRefs.current.forEach((el, idx) => {
          if (!el) return;
          ScrollTrigger.create({
            trigger: el,
            start: 'top 58%',
            end: 'bottom 42%',
            onEnter: () => setActiveIndex(idx),
            onEnterBack: () => setActiveIndex(idx),
          });
        });

        if (stageRef.current) {
          gsap.fromTo(
            stageRef.current,
            { y: 14 },
            {
              y: -10,
              ease: 'none',
              scrollTrigger: {
                trigger: sectionRef.current,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            }
          );
        }
      }, sectionRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, [reduced]);

  const activeChapter = KITCHEN_CHAPTERS[activeIndex];

  return (
    <section
      id="kitchen-spotlight"
      ref={sectionRef}
      className="relative bg-[#FAF6F0] py-20 text-[#2B1D16] lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#B8532B]">
              Modular Kitchen Spotlight
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#2B1D16] sm:text-5xl">
              Engineered for <span className="text-[#B8532B] italic">Indian Kitchens</span>
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onSelectServiceForQuote?.('Modular Kitchen')}
            className="self-start rounded-full bg-brand-gradient px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white shadow-[0_10px_24px_rgba(184,83,43,0.25)] transition hover:opacity-95 md:self-auto"
          >
            Book Free Kitchen Measurement
          </button>
        </div>

        <div className="grid items-start gap-8 lg:grid-cols-12">
          {/* Right Sticky Kitchen Visual Stage */}
          <div className="order-1 lg:sticky lg:top-28 lg:order-2 lg:col-span-7">
            <div
              ref={stageRef}
              className="relative aspect-[16/11] overflow-hidden rounded-2xl border border-[#E8DCCB] bg-white shadow-[0_20px_54px_rgba(122,75,42,0.16)]"
            >
              {KITCHEN_CHAPTERS.map((ch, idx) => (
                <img
                  key={ch.id}
                  src={ch.image}
                  alt={ch.title}
                  loading="lazy"
                  className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ease-out ${
                    idx === activeIndex ? 'scale-100 opacity-100' : 'scale-105 opacity-0'
                  }`}
                />
              ))}

              <div className="absolute inset-0 bg-gradient-to-t from-[#2B1D16]/75 via-[#2B1D16]/10 to-transparent" />

              {/* Live Feature Callout Badge */}
              <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-end justify-between gap-4">
                <div className="rounded-2xl border border-[#E8DCCB] bg-white/92 px-5 py-3.5 text-[#2B1D16] shadow-lg backdrop-blur-md">
                  <p className="text-[11px] font-semibold uppercase tracking-widest text-[#B8532B]">
                    {activeChapter.eyebrow}
                  </p>
                  <p className="mt-0.5 font-display text-xl font-bold text-[#2B1D16]">
                    {activeChapter.title}
                  </p>
                  <p className="mt-1 inline-flex items-center gap-1.5 text-xs font-medium text-[#7A4B2A]">
                    <Check className="h-3.5 w-3.5 text-[#B8532B]" />
                    {activeChapter.spec}
                  </p>
                </div>

                <div className="flex gap-1.5">
                  {KITCHEN_CHAPTERS.map((ch, idx) => (
                    <button
                      key={ch.id}
                      type="button"
                      aria-label={`View ${ch.title}`}
                      onClick={() => setActiveIndex(idx)}
                      className={`h-2 rounded-full transition-all ${
                        idx === activeIndex ? 'w-8 bg-brand-gradient' : 'w-2.5 bg-white/75'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Left Scrollable Chapter List */}
          <div className="order-2 space-y-4 lg:order-1 lg:col-span-5 lg:space-y-6">
            {KITCHEN_CHAPTERS.map((ch, idx) => {
              const active = idx === activeIndex;
              const Icon = ch.icon;
              return (
                <button
                  key={ch.id}
                  ref={(el) => {
                    chapterRefs.current[idx] = el;
                  }}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`w-full rounded-2xl border p-5 text-left transition-all sm:p-6 ${
                    active
                      ? 'border-[#C79A6B] bg-white shadow-[0_14px_38px_rgba(122,75,42,0.14)]'
                      : 'border-[#E8DCCB] bg-white/75 hover:bg-white'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <span
                      className={`mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition ${
                        active
                          ? 'bg-brand-gradient text-white shadow-sm'
                          : 'bg-[#F3EADD] text-[#7A4B2A]'
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#7A4B2A]">
                        {ch.eyebrow}
                      </p>
                      <h3 className="mt-0.5 font-display text-xl font-bold text-[#2B1D16]">
                        {ch.title}
                      </h3>
                      <p className="mt-1.5 text-justify text-sm leading-relaxed text-[#6F5E52]">{ch.desc}</p>
                      <span className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-[#FAF6F0] px-3 py-1 text-[11px] font-semibold text-[#7A4B2A] border border-[#E8DCCB]">
                        <Check className="h-3 w-3 text-[#B8532B]" />
                        {ch.spec}
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
