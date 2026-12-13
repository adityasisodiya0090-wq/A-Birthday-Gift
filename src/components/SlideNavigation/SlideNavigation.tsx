import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { ProgressIndicator } from '../ProgressIndicator/ProgressIndicator';

export interface SlideNavigationProps {
  currentSlide: number;
  totalSlides: number;
  slideTitles: readonly string[];
  onPrev: () => void;
  onNext: () => void;
  onSelectSlide: (index: number) => void;
}

export const SlideNavigation: React.FC<SlideNavigationProps> = ({
  currentSlide,
  totalSlides,
  slideTitles,
  onPrev,
  onNext,
  onSelectSlide,
}) => {
  const isFirst = currentSlide === 0;
  const isLast = currentSlide === totalSlides - 1;

  return (
    <nav
      aria-label="Slide navigation"
      className="w-full max-w-5xl mx-auto mt-5 sm:mt-6 flex items-center justify-between gap-3 px-1"
    >
      <button
        type="button"
        onClick={onPrev}
        disabled={isFirst}
        aria-label="Previous slide"
        className="group btn-dreamy-soft inline-flex items-center justify-center gap-1.5 min-h-[44px] min-w-[44px] px-4 py-2 rounded-2xl border border-[#BD7892]/30 bg-[#FFFDF9]/90 hover:bg-[#FFE5EC] text-sm font-semibold text-[#4A3340] whitespace-nowrap shrink-0 disabled:opacity-35 disabled:hover:bg-[#FFFDF9]/90"
      >
        <ChevronLeft
          className="w-4 h-4 shrink-0 transition-transform duration-180 group-hover:-translate-x-0.5"
          aria-hidden="true"
        />
        <span className="hidden sm:inline">Previous</span>
      </button>

      <ProgressIndicator
        currentSlide={currentSlide}
        totalSlides={totalSlides}
        slideTitles={slideTitles}
        onSelectSlide={onSelectSlide}
      />

      <button
        type="button"
        onClick={onNext}
        disabled={isLast}
        aria-label="Next slide"
        className="group btn-dreamy-primary inline-flex items-center justify-center gap-1.5 min-h-[44px] min-w-[44px] px-4 py-2 rounded-2xl bg-[#96506C] hover:bg-[#82415B] text-sm font-semibold text-[#FFF9F2] shadow-xs whitespace-nowrap shrink-0 disabled:opacity-35 disabled:hover:bg-[#96506C]"
      >
        <span className="hidden sm:inline">Next</span>
        <ChevronRight
          className="w-4 h-4 shrink-0 transition-transform duration-180 group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      </button>
    </nav>
  );
};
