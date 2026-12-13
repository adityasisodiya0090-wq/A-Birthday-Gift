import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { BIRTHDAY_CONTENT } from '../data/birthdayContent';
import { MOTION_LANGUAGE } from '../data/atmosphereConfig';
import { Teddy } from '../components/Teddy/Teddy';
import {
  FlowerMotif,
  RibbonBow,
  SparkleStar,
} from '../components/Decorations/Decorations';

export const AppreciationSlide: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const content = BIRTHDAY_CONTENT.slides.appreciation;
  const [openedCard, setOpenedCard] = useState<number | null>(null);

  const reveal = (delay: number) => ({
    initial: prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 },
    animate: { opacity: 1, y: 0 },
    transition: {
      duration: prefersReducedMotion ? 0.08 : 0.36,
      delay: prefersReducedMotion ? 0 : delay,
      ease: MOTION_LANGUAGE.EASE_DREAMY,
    },
  });

  return (
    <div className="relative py-2 sm:py-4">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        {/* Left: Thoughtful, gradually revealed appreciation message */}
        <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left">
          <motion.p
            {...reveal(0.02)}
            className="text-xs sm:text-sm font-semibold tracking-wide text-[#96506C]"
          >
            {content.kicker}
          </motion.p>

          <motion.h1
            {...reveal(0.06)}
            className="mt-3 text-3xl sm:text-5xl font-semibold text-[#4A3340] leading-[1.15]"
          >
            {content.heading}
          </motion.h1>

          <motion.p
            {...reveal(0.14)}
            className="mt-5 text-lg font-medium leading-relaxed text-[#573D4A] max-w-xl"
          >
            {content.lead}
          </motion.p>

          <div className="mt-4 space-y-3.5 text-base leading-relaxed text-[#654B58] max-w-xl">
            {content.paragraphs.map((para, idx) => (
              <motion.p key={idx} {...reveal(0.22 + idx * 0.1)}>
                {para}
              </motion.p>
            ))}
          </div>

          {/* Grounded three-point appreciation row */}
          <div className="mt-7 w-full grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
            {content.highlights.map((item, idx) => (
              <motion.button
                key={item.label}
                type="button"
                aria-expanded={openedCard === idx}
                onClick={() => setOpenedCard(openedCard === idx ? null : idx)}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                {...reveal(0.36 + idx * 0.08)}
                className="card-dreamy-hover text-left rounded-2xl bg-[#FFFDF9]/90 border border-[#BD7892]/20 p-4 focus-visible:outline-[#96506C]"
              >
                <span className="flex items-center justify-between gap-2">
                  <span className="font-serif text-base font-semibold text-[#96506C]">{item.label}</span>
                  <span aria-hidden="true" className="text-lg">{openedCard === idx ? '💖' : '✨'}</span>
                </span>
                <span className="mt-1.5 block text-sm leading-relaxed text-[#654B58]">{item.text}</span>
                {openedCard === idx && <motion.span initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} className="mt-2 block font-hand text-lg text-[#96506C]">A little appreciation note, just for you! 🌷</motion.span>}
                <span className="mt-2 block text-[0.68rem] font-bold tracking-wide text-[#A06C82]">{openedCard === idx ? 'TAP TO TUCK AWAY' : 'TAP TO OPEN'} </span>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Right: Soft lavender-blush portrait with Teddy sitting calmly beside the message */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 8 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{
            duration: prefersReducedMotion ? 0.08 : 0.44,
            delay: prefersReducedMotion ? 0 : 0.16,
            ease: MOTION_LANGUAGE.EASE_DREAMY,
          }}
          className="lg:col-span-5 flex items-center justify-center"
        >
          <div className="card-dreamy-hover relative w-64 h-68 sm:w-76 sm:h-80 rounded-[2.5rem] bg-gradient-to-tr from-[#EAE2FF]/70 via-[#FFF9F2] to-[#FFE5EC]/75 border border-[#BD7892]/20 flex flex-col items-center justify-center p-6">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2" aria-hidden="true">
              <RibbonBow className="w-10 h-6" />
            </div>
            <div className="absolute top-5 right-5 text-[#BD7892]/75 animate-twinkle" aria-hidden="true">
              <SparkleStar className="w-5 h-5" />
            </div>
            <div className="absolute bottom-5 left-5 opacity-85" aria-hidden="true">
              <FlowerMotif className="w-9 h-9" />
            </div>

            <Teddy
              state="sitting"
              expression="smiling"
              size="lg"
              label="Plush teddy bear sitting peacefully beside the appreciation message"
            />
            <p className="mt-2 font-hand text-2xl text-[#96506C]">
              always shine bright
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
