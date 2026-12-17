import { useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { SiteImage } from './SiteImage';

interface BeforeAfterSliderProps {
  beforeImage: string;
  afterImage: string;
  beforeAlt?: string;
  afterAlt?: string;
  aspectClass?: string;
}

export function BeforeAfterSlider({
  beforeImage,
  afterImage,
  beforeAlt = 'Before renovation condition',
  afterAlt = 'Completed renovation interior',
  aspectClass = 'aspect-[16/10]',
}: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(52);

  return (
    <div className={`relative w-full ${aspectClass} rounded-[12px] overflow-hidden select-none bg-[#EDE6DA] group`}>
      {/* After image (full width underneath) */}
      <SiteImage
        src={afterImage}
        alt={afterAlt}
        containerClassName="absolute inset-0 w-full h-full"
        className="w-full h-full object-cover"
      />

      {/* Before image (clipped left side) */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <SiteImage
          src={beforeImage}
          alt={beforeAlt}
          containerClassName="w-full h-full"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Labels */}
      <span className="pointer-events-none absolute top-3 left-3 bg-[#2E2A26]/80 text-[#F7F3EC] text-xs font-medium px-2.5 py-1 rounded-md">
        Before
      </span>
      <span className="pointer-events-none absolute top-3 right-3 bg-[#3B4A2F]/85 text-[#F7F3EC] text-xs font-medium px-2.5 py-1 rounded-md">
        After
      </span>

      {/* Divider handle */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 w-0.5 bg-[#F7F3EC] shadow-md"
        style={{ left: `${position}%` }}
      >
        <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-[#C2603B] text-white flex items-center justify-center shadow-lg border-2 border-[#F7F3EC]">
          <MoveHorizontal className="w-4 h-4" strokeWidth={1.75} />
        </div>
      </div>

      {/* Accessible range input spanning the slider */}
      <input
        type="range"
        min={5}
        max={95}
        value={position}
        onChange={(e) => setPosition(Number(e.target.value))}
        aria-label="Slide to compare before and after renovation"
        className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-10"
      />
    </div>
  );
}
