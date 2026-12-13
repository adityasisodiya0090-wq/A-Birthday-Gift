import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { RotateCcw } from 'lucide-react';
import { MOTION_LANGUAGE } from '../../data/atmosphereConfig';
import {
  FlowerMotif,
  HeartMotif,
  SparkleStar,
} from '../Decorations/Decorations';

export interface LetterContent {
  salutation: string;
  paragraphs: readonly string[];
  closing?: string;
  signoff: string;
}

export interface LetterCardProps {
  letter: LetterContent;
  onReplay?: () => void;
  replayLabel?: string;
  interactive?: boolean;
}

export const LetterCard: React.FC<LetterCardProps> = React.memo(
  ({
    letter,
    onReplay,
    replayLabel = 'Replay envelope',
    interactive = true,
  }) => {
    const prefersReducedMotion = useReducedMotion();

    return (
      <motion.article
        aria-label="Personal birthday letter for Sonakshi"
        initial={
          prefersReducedMotion
            ? { opacity: 0 }
            : { opacity: 0, y: 20, scale: 0.97 }
        }
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={
          prefersReducedMotion
            ? { opacity: 0 }
            : { opacity: 0, y: 14, scale: 0.97 }
        }
        transition={{
          duration: prefersReducedMotion ? 0.1 : 0.42,
          ease: MOTION_LANGUAGE.EASE_DREAMY,
        }}
        className="letter-paper relative w-full rounded-[1.5rem] sm:rounded-[1.75rem] px-4 py-5 sm:px-9 sm:py-8 text-left"
      >
        {/* Subtle inner stationery frame border */}
        <div
          className="pointer-events-none absolute inset-2 sm:inset-2.5 rounded-[1.15rem] sm:rounded-[1.25rem] border border-[#BD7892]/14"
          aria-hidden="true"
        />

        {/* Delicate decorative accents in paper corners */}
        <div
          className="pointer-events-none absolute -top-3 right-1 sm:-top-3.5 sm:-right-2.5 opacity-85"
          aria-hidden="true"
        >
          <FlowerMotif className="w-7 h-7 sm:w-8 sm:h-8" />
        </div>
        <div
          className="pointer-events-none absolute top-5 right-7 text-[#D99BB3]/70 animate-twinkle"
          aria-hidden="true"
        >
          <SparkleStar className="w-4 h-4" />
        </div>

        {/* Salutation header */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.3,
            delay: prefersReducedMotion ? 0 : 0.08,
            ease: MOTION_LANGUAGE.EASE_DREAMY,
          }}
          className="relative flex items-center justify-between gap-4 pb-3 mb-4 border-b border-[#BD7892]/20"
        >
          <p className="font-hand text-[1.75rem] sm:text-[2.1rem] text-[#96506C] leading-none">
            {letter.salutation}
          </p>
          <HeartMotif className="w-4 h-4 text-[#BD7892]/75 shrink-0 mr-4" />
        </motion.div>

        {/* Gradually revealed personal letter paragraphs */}
        <div className="relative space-y-3.5 text-[15px] sm:text-base leading-[1.75] text-[#553D49]">
          {letter.paragraphs.map((para, idx) => (
            <motion.p
              key={idx}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 7 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.34,
                delay: prefersReducedMotion ? 0 : 0.14 + idx * 0.09,
                ease: MOTION_LANGUAGE.EASE_DREAMY,
              }}
            >
              {para}
            </motion.p>
          ))}
        </div>

        {/* Handwritten signoff & replay envelope button */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.34,
            delay: prefersReducedMotion
              ? 0
              : 0.18 + letter.paragraphs.length * 0.09,
            ease: MOTION_LANGUAGE.EASE_DREAMY,
          }}
          className="relative mt-6 pt-3.5 border-t border-[#BD7892]/15 flex flex-col sm:flex-row sm:items-end justify-between gap-4"
        >
          <div>
            {letter.closing && (
              <p className="text-sm text-[#7E6170]">{letter.closing}</p>
            )}
            <p className="font-hand text-2xl sm:text-[1.75rem] text-[#96506C] leading-snug">
              {letter.signoff}
            </p>
          </div>

          {interactive && onReplay && (
            <button
              type="button"
              onClick={onReplay}
              aria-expanded="true"
              className="group btn-dreamy-soft self-stretch sm:self-end inline-flex items-center justify-center gap-2 min-h-[48px] w-full sm:w-auto px-4 py-2.5 rounded-2xl border border-[#BD7892]/35 bg-[#FFF9F2] text-sm font-semibold text-[#654B58] whitespace-nowrap shrink-0"
            >
              <RotateCcw
                className="w-3.5 h-3.5 shrink-0 transition-transform duration-200 sm:group-hover:-rotate-45"
                aria-hidden="true"
              />
              <span>{replayLabel}</span>
            </button>
          )}
        </motion.div>
      </motion.article>
    );
  }
);
