import { Suspense, lazy, useState } from 'react';
import { motion } from 'framer-motion';
import { Eye, EyeOff, Move3d, Palette, Ruler } from 'lucide-react';
import { SHOWCASE_ITEMS, WOOD_FINISHES } from '../data/showcase';

const ShowcaseScene = lazy(() => import('../components/three/ShowcaseScene'));

export default function Showcase3DSection({ onSelectServiceForQuote }) {
  const [activeTabId, setActiveTabId] = useState(SHOWCASE_ITEMS[0].id);
  const [finishId, setFinishId] = useState(WOOD_FINISHES[0].id);
  const [showHotspots, setShowHotspots] = useState(true);

  const activeItem = SHOWCASE_ITEMS.find((i) => i.id === activeTabId) || SHOWCASE_ITEMS[0];
  const activeFinish = WOOD_FINISHES.find((f) => f.id === finishId) || WOOD_FINISHES[0];

  return (
    <section
      id="showcase-3d"
      className="relative overflow-hidden bg-[#F3EADD] py-20 text-[#2B1D16] sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-1/4 h-80 w-80 rounded-full bg-[#FBE9DA]/90 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-10 h-80 w-80 rounded-full bg-[#F1E1C8]/90 blur-[110px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#B8532B]">
              Interactive Material Studio
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#2B1D16] sm:text-5xl">
              Explore Our Craft <span className="text-[#B8532B] italic">in 3D</span>
            </h2>
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2 rounded-2xl border border-[#E8DCCB] bg-white p-1.5 shadow-sm">
            {SHOWCASE_ITEMS.map((item) => {
              const active = item.id === activeTabId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTabId(item.id)}
                  className={`relative rounded-xl px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                    active ? 'text-white' : 'text-[#6F5E52] hover:text-[#2B1D16]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="showcaseTabBg"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-xl bg-brand-gradient shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* 3D Canvas Stage */}
          <div className="relative h-[380px] overflow-hidden rounded-2xl border border-[#E8DCCB] bg-gradient-to-b from-[#FAF6F0] to-[#F3EADD] shadow-[0_14px_40px_rgba(122,75,42,0.12)] sm:h-[480px] lg:col-span-8">
            <Suspense
              fallback={
                <div className="flex h-full items-center justify-center">
                  <div className="h-9 w-9 animate-spin rounded-full border-2 border-[#E8DCCB] border-t-[#B8532B]" />
                </div>
              }
            >
              <ShowcaseScene
                activeTab={activeTabId}
                finish={activeFinish}
                showHotspots={showHotspots}
                hotspots={activeItem.hotspots}
              />
            </Suspense>

            <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full border border-[#E8DCCB] bg-white/90 px-3.5 py-1.5 text-[11px] font-medium text-[#2B1D16] shadow-sm backdrop-blur-md">
              <Move3d className="h-3.5 w-3.5 text-[#B8532B]" />
              <span>Drag to orbit · Live finish preview</span>
            </div>

            <button
              type="button"
              onClick={() => setShowHotspots((v) => !v)}
              className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-[#E8DCCB] bg-white/90 px-3.5 py-1.5 text-[11px] font-medium text-[#2B1D16] shadow-sm backdrop-blur-md transition hover:border-[#B8532B]"
            >
              {showHotspots ? (
                <Eye className="h-3.5 w-3.5 text-[#B8532B]" />
              ) : (
                <EyeOff className="h-3.5 w-3.5 text-[#6F5E52]" />
              )}
              <span>{showHotspots ? 'Hide Callouts' : 'Show Callouts'}</span>
            </button>
          </div>

          {/* Material Customizer & Spec Panel */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#E8DCCB] bg-white p-6 shadow-[0_14px_40px_rgba(122,75,42,0.12)] lg:col-span-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#B8532B]">
                {activeItem.label}
              </p>
              <h3 className="mt-1.5 font-display text-2xl font-bold text-[#2B1D16]">
                {activeItem.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#6F5E52]">
                {activeItem.subtitle}
              </p>

              {/* Wood / Finish Swatches */}
              <div className="mt-6">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#7A4B2A]">
                  <Palette className="h-3.5 w-3.5 text-[#D4A24C]" />
                  <span>Select Wood Finish</span>
                </div>
                <div className="mt-3 grid grid-cols-2 gap-2">
                  {WOOD_FINISHES.map((finish) => {
                    const selected = finish.id === finishId;
                    return (
                      <button
                        key={finish.id}
                        type="button"
                        onClick={() => setFinishId(finish.id)}
                        className={`flex items-center gap-2 rounded-xl border p-2.5 text-left transition ${
                          selected
                            ? 'border-[#B8532B] bg-[#FAF6F0] shadow-sm'
                            : 'border-[#E8DCCB] bg-white hover:border-[#C79A6B]'
                        }`}
                      >
                        <span
                          className="h-5 w-5 shrink-0 rounded-full border border-[#E8DCCB] shadow-inner"
                          style={{ backgroundColor: finish.woodHex }}
                        />
                        <span className="text-xs font-medium text-[#2B1D16]">{finish.name}</span>
                      </button>
                    );
                  })}
                </div>
                <p className="mt-2.5 text-[11px] text-[#6F5E52]">{activeFinish.description}</p>
              </div>

              {/* Quick Specs */}
              <div className="mt-5 space-y-2 rounded-2xl border border-[#E8DCCB] bg-[#FAF6F0] p-4 text-xs">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-[#6F5E52]">
                    <Ruler className="h-3.5 w-3.5 text-[#7A4B2A]" /> Dimensions
                  </span>
                  <span className="font-medium text-[#2B1D16]">{activeItem.dimensions}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#6F5E52]">Craft Timeline</span>
                  <span className="font-medium text-[#2B1D16]">{activeItem.leadTime}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#6F5E52]">Indicative Price</span>
                  <span className="font-semibold text-[#B8532B]">{activeItem.startingPrice}</span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onSelectServiceForQuote?.(activeItem.label)}
              className="mt-6 w-full rounded-full bg-brand-gradient py-3.5 text-xs font-semibold uppercase tracking-wider text-white shadow-[0_10px_26px_rgba(184,83,43,0.28)] transition hover:opacity-95"
            >
              Customize This {activeItem.label}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
