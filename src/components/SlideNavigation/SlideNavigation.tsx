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
      aria-label="Chapter navigation"
      data-no-swipe="true"
      className="w-full max-w-5xl mx-auto sm:mt-5 flex items-center justify-between gap-2 sm:gap-3 px-0.5 sm:px-1"
    >
      <button
        type="button"
        onClick={onPrev}
        disabled={isFirst}
        aria-label="Previous chapter"
        className="group btn-dreamy-soft inline-flex items-center justify-center gap-1.5 min-h-[46px] min-w-[46px] px-3 sm:px-4 py-2 rounded-2xl border border-[#BD7892]/30 bg-[#FFFDF9]/95 hover:bg-[#FFE5EC] text-sm font-semibold text-[#4A3340] whitespace-nowrap shrink-0 disabled:opacity-35 disabled:hover:bg-[#FFFDF9]/95"
      >
        <ChevronLeft
          className="w-5 h-5 sm:w-4 sm:h-4 shrink-0 transition-transform duration-180 group-hover:-translate-x-0.5"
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
        aria-label="Next chapter"
        className="group btn-dreamy-primary inline-flex items-center justify-center gap-1.5 min-h-[46px] min-w-[46px] px-3 sm:px-4 py-2 rounded-2xl bg-[#96506C] hover:bg-[#82415B] text-sm font-semibold text-[#FFF9F2] shadow-xs whitespace-nowrap shrink-0 disabled:opacity-35 disabled:hover:bg-[#96506C]"
      >
        <span className="hidden sm:inline">Next</span>
        <ChevronRight
          className="w-5 h-5 sm:w-4 sm:h-4 shrink-0 transition-transform duration-180 group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      </button>
    </nav>
  );
};
