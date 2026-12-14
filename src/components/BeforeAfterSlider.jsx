import { useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';

export default function BeforeAfterSlider({
  beforeImage,
  afterImage,
  beforeLabel = 'Before',
  afterLabel = 'After',
  alt = 'Interior renovation comparison',
}) {
  const containerRef = useRef(null);
  const [percent, setPercent] = useState(52);
  const [dragging, setDragging] = useState(false);

  const updateFromClientX = (clientX) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const raw = ((clientX - rect.left) / rect.width) * 100;
    setPercent(Math.min(96, Math.max(4, raw)));
  };

  return (
    <div
      ref={containerRef}
      role="slider"
      tabIndex={0}
      aria-label="Before and after comparison slider"
      aria-valuemin={4}
      aria-valuemax={96}
      aria-valuenow={Math.round(percent)}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') setPercent((p) => Math.max(4, p - 4));
        if (e.key === 'ArrowRight') setPercent((p) => Math.min(96, p + 4));
      }}
      onPointerDown={(e) => {
        setDragging(true);
        e.currentTarget.setPointerCapture(e.pointerId);
        updateFromClientX(e.clientX);
      }}
      onPointerMove={(e) => {
        if (dragging) updateFromClientX(e.clientX);
      }}
      onPointerUp={() => setDragging(false)}
      onPointerCancel={() => setDragging(false)}
      className="relative aspect-[16/10] w-full select-none overflow-hidden rounded-3xl border border-[#E8DCCB] bg-[#FAF6F0] shadow-[0_18px_46px_rgba(122,75,42,0.14)] touch-none cursor-ew-resize"
    >
      {/* After Image (Full Base) */}
      <img
        src={afterImage}
        alt={`${alt} - After`}
        draggable={false}
        className="absolute inset-0 h-full w-full object-cover"
      />

      {/* Before Image (Clipped Overlay) */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - percent}% 0 0)` }}
      >
        <img
          src={beforeImage}
          alt={`${alt} - Before`}
          draggable={false}
          className="h-full w-full object-cover"
        />
      </div>

      {/* Labels */}
      <span className="pointer-events-none absolute left-4 top-4 rounded-full border border-[#E8DCCB] bg-white/90 px-3.5 py-1 text-xs font-semibold text-[#2B1D16] backdrop-blur-md">
        BEFORE · {beforeLabel}
      </span>
      <span className="pointer-events-none absolute right-4 top-4 rounded-full bg-brand-gradient px-3.5 py-1 text-xs font-semibold text-white shadow-md">
        AFTER · {afterLabel}
      </span>

      {/* Divider Line & Grab Handle */}
      <div
        className="pointer-events-none absolute bottom-0 top-0 w-0.5 bg-white shadow-[0_0_16px_rgba(43,29,22,0.45)]"
        style={{ left: `${percent}%` }}
      >
        <div className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-brand-gradient text-white shadow-xl">
          <MoveHorizontal className="h-5 w-5" />
        </div>
      </div>
    </div>
  );
}
