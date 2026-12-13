import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { formatSlideProgress } from '../../utils/birthdayState';
import { MOTION_LANGUAGE } from '../../data/atmosphereConfig';

export interface ProgressIndicatorProps {
  currentSlide: number;
  totalSlides: number;
  slideTitles: readonly string[];
  onSelectSlide: (index: number) => void;
}

export const ProgressIndicator: React.FC<ProgressIndicatorProps> = ({
  currentSlide,
  totalSlides,
  slideTitles,
  onSelectSlide,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const progressText = formatSlideProgress(currentSlide, totalSlides);

  const activeTitle = slideTitles[currentSlide] ?? `Chapter ${currentSlide + 1}`;

  return (
    <div
      className="min-w-0 flex-1 sm:flex-none flex flex-col sm:flex-row items-center justify-center gap-0.5 sm:gap-4"
      aria-label={`Chapter progress ${progressText}`}
    >
      {/* Mobile readable active chapter title + progress */}
      <div className="sm:hidden flex items-center justify-center gap-1.5 text-xs font-bold text-[#96506C] leading-tight max-w-full">
        <span className="truncate">{activeTitle}</span>
        <span aria-hidden="true" className="text-[#BD7892]/70">·</span>
        <span className="text-[#654B58] tabular-nums shrink-0">{progressText}</span>
      </div>

      {/* Interactive step dots with smooth animated active indicator */}
      <div
        className="flex items-center justify-center gap-0 sm:gap-1"
        role="tablist"
        aria-label="Birthday chapters"
      >
        {Array.from({ length: totalSlides }).map((_, index) => {
          const isActive = index === currentSlide;
          const isVisited = index < currentSlide;
          const title = slideTitles[index] ?? `Chapter ${index + 1}`;
          return (
            <button
              key={index}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={`Go to chapter ${index + 1} of ${totalSlides}: ${title}`}
              title={title}
              onClick={() => onSelectSlide(index)}
              className="group min-w-[40px] min-h-[36px] sm:min-w-[44px] sm:min-h-[44px] flex items-center justify-center px-1 focus-visible:outline-[#96506C]"
            >
              <motion.span
                layout={!prefersReducedMotion}
                transition={{
                  duration: prefersReducedMotion ? 0.05 : 0.24,
                  ease: MOTION_LANGUAGE.EASE_DREAMY,
                }}
                className={`block rounded-full transition-colors duration-200 ${
                  isActive
                    ? 'w-7 h-2.5 sm:w-6 sm:h-2 bg-[#96506C] shadow-[0_0_10px_rgba(189,120,146,0.45)]'
                    : isVisited
                      ? 'w-2.5 h-2.5 sm:w-2 sm:h-2 bg-[#BD7892]/75 group-hover:bg-[#96506C] group-hover:scale-125'
                      : 'w-2.5 h-2.5 sm:w-2 sm:h-2 bg-[#BD7892]/35 group-hover:bg-[#BD7892]/65 group-hover:scale-125'
                }`}
              />
            </button>
          );
        })}
      </div>

      {/* Desktop editorial numeric chapter progress */}
      <motion.span
        key={progressText}
        initial={prefersReducedMotion ? false : { opacity: 0.5, y: 3 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.18, ease: MOTION_LANGUAGE.EASE_DREAMY }}
        className="hidden sm:inline text-sm font-semibold text-[#654B58] tabular-nums whitespace-nowrap shrink-0"
        data-testid="slide-progress"
      >
        {progressText}
      </motion.span>
    </div>
  );
};
