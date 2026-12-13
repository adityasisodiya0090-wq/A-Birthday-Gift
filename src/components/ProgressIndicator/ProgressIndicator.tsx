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

  return (
    <div
      className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4"
      aria-label={`Slide progress ${progressText}`}
    >
      {/* Interactive step dots with smooth animated active indicator */}
      <div
        className="flex items-center gap-1"
        role="tablist"
        aria-label="Birthday slides"
      >
        {Array.from({ length: totalSlides }).map((_, index) => {
          const isActive = index === currentSlide;
          const isVisited = index < currentSlide;
          const title = slideTitles[index] ?? `Slide ${index + 1}`;
          return (
            <button
              key={index}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={`Go to slide ${index + 1} of ${totalSlides}: ${title}`}
              onClick={() => onSelectSlide(index)}
              className="group min-w-[24px] min-h-[36px] flex items-center justify-center px-0.5 focus-visible:outline-[#96506C]"
            >
              <motion.span
                layout={!prefersReducedMotion}
                transition={{
                  duration: prefersReducedMotion ? 0.05 : 0.24,
                  ease: MOTION_LANGUAGE.EASE_DREAMY,
                }}
                className={`block rounded-full transition-colors duration-200 ${
                  isActive
                    ? 'w-6 h-2 bg-[#96506C] shadow-[0_0_10px_rgba(189,120,146,0.45)]'
                    : isVisited
                      ? 'w-2 h-2 bg-[#BD7892]/75 group-hover:bg-[#96506C] group-hover:scale-125'
                      : 'w-2 h-2 bg-[#BD7892]/30 group-hover:bg-[#BD7892]/65 group-hover:scale-125'
                }`}
              />
            </button>
          );
        })}
      </div>

      {/* Quiet unboxed editorial numeric chapter progress with subtle enter glide */}
      <motion.span
        key={progressText}
        initial={prefersReducedMotion ? false : { opacity: 0.5, y: 3 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.18, ease: MOTION_LANGUAGE.EASE_DREAMY }}
        className="text-sm font-semibold text-[#654B58] tabular-nums whitespace-nowrap shrink-0"
        data-testid="slide-progress"
      >
        {progressText}
      </motion.span>
    </div>
  );
};
