import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { BIRTHDAY_CONTENT } from '../data/birthdayContent';
import { MOTION_LANGUAGE } from '../data/atmosphereConfig';
import { Teddy } from '../components/Teddy/Teddy';
import {
  FlowerMotif,
  HeartMotif,
  SoftCloud,
  SparkleStar,
} from '../components/Decorations/Decorations';

export const SupportSlide: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const content = BIRTHDAY_CONTENT.slides.support;

  const reveal = (delay: number) => ({
    initial: prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 },
    animate: { opacity: 1, y: 0 },
    transition: {
      duration: prefersReducedMotion ? 0.08 : 0.4,
      delay: prefersReducedMotion ? 0 : delay,
      ease: MOTION_LANGUAGE.EASE_DREAMY,
    },
  });

  return (
    <div className="relative py-1 sm:py-2">
      <div className="max-w-3xl mx-auto flex flex-col items-center text-center">
        <motion.p
          {...reveal(0.02)}
          className="text-xs sm:text-sm font-semibold tracking-wide text-[#96506C]"
        >
          {content.kicker}
        </motion.p>

        <motion.h2
          {...reveal(0.07)}
          className="mt-2 text-[1.8rem] sm:text-[2.65rem] font-semibold text-[#4A3340] leading-[1.15]"
        >
          {content.heading}
        </motion.h2>

        {/* Warm cream and blush-pink friendship promise stationery card */}
        <motion.div
          {...reveal(0.15)}
          className="relative mt-4 sm:mt-5 w-full rounded-[1.75rem] sm:rounded-[2rem] bg-gradient-to-br from-[#FFFDF9] via-[#FFF6F2] to-[#FFE5EC]/68 border border-[#BD7892]/26 px-5 py-5 sm:px-11 sm:py-7 shadow-[0_20px_44px_-26px_rgba(101,75,88,0.22)]"
        >
          {/* Soft decorative framing details */}
          <div className="hidden sm:block absolute -top-4 left-8 opacity-85 animate-cloud-glide" aria-hidden="true">
            <SoftCloud className="w-16 h-9" />
          </div>
          <div className="absolute top-3.5 right-4 sm:top-4 sm:right-7 text-[#D99BB3]/70 animate-twinkle" aria-hidden="true">
            <SparkleStar className="w-4 h-4" />
          </div>
          <div className="hidden sm:block absolute -bottom-4 right-8 opacity-85" aria-hidden="true">
            <FlowerMotif className="w-8 h-8" />
          </div>
          <div className="absolute bottom-3.5 left-4 sm:bottom-5 sm:left-7 text-[#F2A6BF]/70 animate-heart-drift" aria-hidden="true">
            <HeartMotif className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </div>

          <p className="font-hand text-[1.45rem] sm:text-2xl text-[#96506C] mb-2">
            {content.promiseTag}
          </p>

          <motion.blockquote
            {...reveal(0.24)}
            className="font-serif text-[1.06rem] sm:text-[1.32rem] leading-[1.7] text-[#4A3340]"
          >
            &ldquo;{content.message}&rdquo;
          </motion.blockquote>

          <motion.div
            {...reveal(0.36)}
            className="mt-4 pt-3 border-t border-[#BD7892]/16 flex items-center justify-center gap-2 text-[#96506C]"
          >
            <HeartMotif className="w-4 h-4 shrink-0" />
            <span className="font-hand text-[1.35rem] sm:text-2xl">{content.closingWhisper}</span>
            <HeartMotif className="w-4 h-4 shrink-0" />
          </motion.div>
        </motion.div>

        {/* Gentle plush Teddy holding a small heart */}
        <motion.div
          {...reveal(0.3)}
          className="mt-3.5 flex items-center justify-center"
        >
          <Teddy
            state="love"
            expression="gentle"
            size="sm"
            label="Gentle plush teddy bear holding a small pink heart in warm support"
          />
        </motion.div>
      </div>
    </div>
  );
};
