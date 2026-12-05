const ITEMS = [
  'Selected Works',
  'Spatial Interfaces',
  'Brand Architecture',
  '3D & WebGL Systems',
  'Motion Choreography',
  'Zurich & Tokyo',
];

export default function MarqueeRibbon() {
  return (
    <div
      aria-hidden="true"
      className="w-full border-y border-white/[0.08] bg-[#0B0B0D] py-4 overflow-hidden select-none"
    >
      <div className="animate-marquee">
        {[0, 1].map((dup) => (
          <div key={dup} className="flex items-center shrink-0">
            {ITEMS.map((item, idx) => (
              <div key={`${dup}-${idx}`} className="flex items-center">
                <span className="font-display text-sm md:text-base font-medium tracking-wide text-[#94A3B8] px-6 md:px-10 whitespace-nowrap">
                  {item}
                </span>
                <span className="text-[#2563EB] text-xs" aria-hidden="true">
                  ◆
                </span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
