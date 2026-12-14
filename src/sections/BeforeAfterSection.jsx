import { useState } from 'react';
import { CheckCircle2, Clock, MapPin } from 'lucide-react';
import BeforeAfterSlider from '../components/BeforeAfterSlider';
import { BEFORE_AFTER_CASES } from '../data/projects';

export default function BeforeAfterSection() {
  const [activeId, setActiveId] = useState(BEFORE_AFTER_CASES[0].id);
  const current = BEFORE_AFTER_CASES.find((c) => c.id === activeId) || BEFORE_AFTER_CASES[0];

  return (
    <section id="before-after" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#B8532B]">
              POP · Painting · Civil Work
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#2B1D16] sm:text-5xl">
              Drag to Reveal the <span className="text-[#B8532B] italic">Transformation</span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {BEFORE_AFTER_CASES.map((item) => {
              const selected = item.id === activeId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveId(item.id)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                    selected
                      ? 'bg-brand-gradient text-white shadow-sm'
                      : 'border border-[#E8DCCB] bg-[#FAF6F0] text-[#2B1D16] hover:border-[#C79A6B]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid items-center gap-8 lg:grid-cols-12">
          <div className="order-1 lg:order-2 lg:col-span-8">
            <BeforeAfterSlider
              key={current.id}
              beforeImage={current.beforeImage}
              afterImage={current.afterImage}
              beforeLabel={current.beforeLabel}
              afterLabel={current.afterLabel}
              alt={current.title}
            />
          </div>

          <div className="order-2 rounded-2xl border border-[#E8DCCB] bg-[#FAF6F0] p-6 shadow-[0_12px_32px_rgba(122,75,42,0.12)] sm:p-8 lg:order-1 lg:col-span-4">
            <span className="inline-block rounded-full bg-[#FBE9DA] px-3 py-1 text-xs font-semibold text-[#B8532B]">
              {current.label}
            </span>
            <h3 className="mt-3 font-display text-2xl font-bold text-[#2B1D16]">
              {current.title}
            </h3>

            <div className="mt-4 space-y-2 text-xs text-[#6F5E52]">
              <p className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-[#B8532B]" />
                <span>{current.location}</span>
              </p>
              <p className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-[#D4A24C]" />
                <span>{current.duration}</span>
              </p>
            </div>

            <div className="mt-6 space-y-2.5 border-t border-[#E8DCCB] pt-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#7A4B2A]">
                Execution Highlights
              </p>
              {current.highlights.map((h) => (
                <div key={h} className="flex items-center gap-2.5 text-sm text-[#2B1D16]">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#B8532B]" />
                  <span>{h}</span>
                </div>
              ))}
            </div>

            <p className="mt-6 rounded-xl border border-[#E8DCCB] bg-white p-3 text-xs text-[#6F5E52]">
              Tip: Drag the center handle left or right to compare bare site condition against finished handover.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
