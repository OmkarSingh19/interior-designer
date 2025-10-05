import { useState } from 'react';

const BeforeAfterSlider = ({ before, after, labelBefore = 'Before', labelAfter = 'After' }) => {
  const [position, setPosition] = useState(50);

  return (
    <div className="mt-8 w-full">
      <div className="relative h-72 w-full overflow-hidden rounded-3xl border border-white/40 bg-black/40">
        <img src={before} alt={labelBefore} className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
        <div
          className="absolute inset-0 overflow-hidden border-r border-white/60 shadow-[10px_0_20px_rgba(0,0,0,0.2)]"
          style={{ width: `${position}%` }}
        >
          <img src={after} alt={labelAfter} className="h-full w-full object-cover" loading="lazy" />
        </div>
        <div
          className="absolute inset-y-0 flex w-px -translate-x-1/2 flex-col items-center justify-between bg-white/40"
          style={{ left: `${position}%` }}
        >
          <span className="mt-4 rounded-full bg-white/70 px-3 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.3em] text-ink/80">
            {labelBefore}
          </span>
          <span className="mb-4 rounded-full bg-white/70 px-3 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.3em] text-ink/80">
            {labelAfter}
          </span>
        </div>
      </div>
      <input
        type="range"
        min="0"
        max="100"
        value={position}
        onChange={(event) => setPosition(Number(event.target.value))}
        className="mt-4 w-full accent-accent"
        aria-label="Before and after comparison slider"
      />
    </div>
  );
};

export default BeforeAfterSlider;
