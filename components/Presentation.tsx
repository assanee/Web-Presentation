"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { features } from "@/data/features";
import BackgroundEffects from "@/components/BackgroundEffects";
import NavBar from "@/components/NavBar";
import SlideIndicators from "@/components/SlideIndicators";
import TitleSlide from "@/components/slides/TitleSlide";
import AgendaSlide from "@/components/slides/AgendaSlide";
import FeatureSlide from "@/components/slides/FeatureSlide";
import SummarySlide from "@/components/slides/SummarySlide";
import ThankYouSlide from "@/components/slides/ThankYouSlide";

export default function Presentation() {
  const [current, setCurrent] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const touchStartX = useRef(0);
  const touchStartY = useRef(0);

  // Total slides: Title + Agenda + 5 features + Summary + ThankYou = 9
  const total = 2 + features.length + 2;

  const goToSlide = useCallback(
    (index: number) => {
      if (index === current || isAnimating || index < 0 || index >= total) return;
      setIsAnimating(true);
      setCurrent(index);
      setTimeout(() => setIsAnimating(false), 500);
    },
    [current, isAnimating, total]
  );

  const nextSlide = useCallback(() => goToSlide(current + 1), [current, goToSlide]);
  const prevSlide = useCallback(() => goToSlide(current - 1), [current, goToSlide]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === "ArrowDown" || e.key === " ") {
        e.preventDefault();
        nextSlide();
      }
      if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        e.preventDefault();
        prevSlide();
      }
      if (e.key === "Home") {
        e.preventDefault();
        goToSlide(0);
      }
      if (e.key === "End") {
        e.preventDefault();
        goToSlide(total - 1);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [nextSlide, prevSlide, goToSlide, total]);

  // Touch swipe
  useEffect(() => {
    const handleTouchStart = (e: TouchEvent) => {
      touchStartX.current = e.changedTouches[0].screenX;
      touchStartY.current = e.changedTouches[0].screenY;
    };
    const handleTouchEnd = (e: TouchEvent) => {
      const dx = e.changedTouches[0].screenX - touchStartX.current;
      const dy = e.changedTouches[0].screenY - touchStartY.current;
      if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 50) {
        dx < 0 ? nextSlide() : prevSlide();
      }
    };
    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    window.addEventListener("touchend", handleTouchEnd, { passive: true });
    return () => {
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchend", handleTouchEnd);
    };
  }, [nextSlide, prevSlide]);

  // Build slides array
  const slides = [
    <TitleSlide key="title" />,
    <AgendaSlide key="agenda" onGoToSlide={goToSlide} />,
    ...features.map((f, i) => <FeatureSlide key={`feature-${f.id}`} feature={f} isActive={current === i + 2} />),
    <SummarySlide key="summary" />,
    <ThankYouSlide key="thankyou" />,
  ];

  return (
    <>
      <BackgroundEffects />

      <div className="relative z-[1] w-full h-full">
        {slides.map((slide, i) => {
          let stateClass = "slide-hidden";
          if (i === current) stateClass = "slide-enter";
          else if (i < current) stateClass = "slide-exit-up";

          return (
            <div
              key={i}
              className={`absolute inset-0 flex items-center justify-center px-10 py-[60px] max-md:px-8 max-md:py-[40px_32px_80px] transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-[opacity,transform] ${stateClass} ${
                i === current ? "pointer-events-auto slide-active" : "pointer-events-none"
              }`}
            >
              <div className="w-full max-w-[1100px]">{slide}</div>
            </div>
          );
        })}
      </div>

      <SlideIndicators total={total} current={current} onGoToSlide={goToSlide} />
      <NavBar current={current} total={total} onPrev={prevSlide} onNext={nextSlide} />
    </>
  );
}
