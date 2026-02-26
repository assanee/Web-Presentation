"use client";

interface SlideIndicatorsProps {
  total: number;
  current: number;
  onGoToSlide: (index: number) => void;
}

export default function SlideIndicators({ total, current, onGoToSlide }: SlideIndicatorsProps) {
  return (
    <div className="fixed right-7 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-2.5 max-[900px]:hidden">
      {Array.from({ length: total }, (_, i) => (
        <button
          key={i}
          onClick={() => onGoToSlide(i)}
          aria-label={`Go to slide ${i + 1}`}
          className={`w-1.5 rounded-full cursor-pointer transition-all duration-300 ${
            i === current
              ? "h-5 indicator-active opacity-100"
              : "h-1.5 bg-text-muted opacity-60 hover:opacity-80"
          }`}
        />
      ))}
    </div>
  );
}
