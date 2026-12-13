import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { BIRTHDAY_CONTENT } from '../data/birthdayContent';
import { MOTION_LANGUAGE } from '../data/atmosphereConfig';
import { Teddy } from '../components/Teddy/Teddy';
import {
  FlowerMotif,
  HeartMotif,
  RibbonBow,
  SparkleStar,
} from '../components/Decorations/Decorations';

export interface WelcomeSlideProps {
  onOpenSurprise: () => void;
}

export const WelcomeSlide: React.FC<WelcomeSlideProps> = ({ onOpenSurprise }) => {
  const prefersReducedMotion = useReducedMotion();
  const content = BIRTHDAY_CONTENT.slides.welcome;

  const reveal = (delay: number) => ({
    initial: prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 },
    animate: { opacity: 1, y: 0 },
    transition: {
      duration: prefersReducedMotion ? 0.08 : 0.38,
      delay: prefersReducedMotion ? 0 : delay,
      ease: MOTION_LANGUAGE.EASE_DREAMY,
    },
  });

  return (
    <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center py-2 sm:py-4">
      {/* Left: Editorial Welcome Typography & CTA */}
      <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left">
        <motion.p
          {...reveal(0.02)}
          className="text-xs sm:text-sm font-semibold tracking-wide text-[#96506C]"
        >
          {content.kicker}
        </motion.p>

        <motion.h1
          {...reveal(0.08)}
          className="mt-3 text-3xl sm:text-5xl font-semibold text-[#4A3340] leading-[1.15]"
        >
          {content.heading}
        </motion.h1>

        <motion.p
          {...reveal(0.14)}
          className="mt-2 font-hand text-4xl sm:text-5xl text-[#96506C] leading-tight"
        >
          {content.recipient}&nbsp;♡
        </motion.p>

        <motion.p
          {...reveal(0.2)}
          className="mt-5 text-base sm:text-[17px] leading-relaxed text-[#654B58] max-w-lg"
        >
          {content.note}
        </motion.p>

        <motion.div {...reveal(0.28)} className="mt-7 sm:mt-8">
          <button
            type="button"
            onClick={onOpenSurprise}
            className="group btn-dreamy-primary inline-flex items-center justify-center gap-2.5 min-h-[48px] px-6 py-3 rounded-2xl bg-[#96506C] hover:bg-[#82415B] text-[#FFF9F2] text-base font-semibold shadow-[0_10px_24px_-10px_rgba(150,80,108,0.55)] whitespace-nowrap shrink-0"
          >
            <span>{content.ctaLabel}</span>
            <ArrowRight
              className="w-4 h-4 shrink-0 transition-transform duration-180 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </button>
        </motion.div>
      </div>

      {/* Right: Dreamy Decorative Composition with Teddy */}
      <motion.div
        initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        className="lg:col-span-5 flex items-center justify-center"
      >
        <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-full bg-gradient-to-br from-[#FFE5EC] via-[#FFF9F2] to-[#EAE2FF]/75 border border-[#BD7892]/20 flex items-center justify-center shadow-[0_24px_48px_-28px_rgba(101,75,88,0.28)]">
          {/* Corner decorative accents arranged organically around the halo */}
          <div className="absolute -top-3 left-1/2 -translate-x-1/2" aria-hidden="true">
            <RibbonBow className="w-12 h-7" />
          </div>
          <div className="absolute top-6 -left-3 animate-float-slow" aria-hidden="true">
            <FlowerMotif className="w-10 h-10" />
          </div>
          <div className="absolute bottom-7 -right-2 animate-float-alt" aria-hidden="true">
            <FlowerMotif className="w-9 h-9" />
          </div>
          <div className="absolute top-12 right-3 text-[#BD7892]/70 animate-twinkle" aria-hidden="true">
            <SparkleStar className="w-5 h-5" />
          </div>
          <div className="absolute bottom-10 left-4 text-[#F29BB8]/80 animate-twinkle" aria-hidden="true">
            <HeartMotif className="w-5 h-5" />
          </div>

          <Teddy
            state="waving"
            size="xl"
            label="Plush teddy bear waving warmly to welcome Sonakshi"
          />
        </div>
      </motion.div>
    </div>
  );
};
