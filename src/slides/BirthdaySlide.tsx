import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { BIRTHDAY_CONTENT } from '../data/birthdayContent';
import { MOTION_LANGUAGE } from '../data/atmosphereConfig';
import { BirthdayCake } from '../components/Decorations/BirthdayCake';
import { Teddy } from '../components/Teddy/Teddy';
import { ConfettiLayer, SparkleStar } from '../components/Decorations/Decorations';

export const BirthdaySlide: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const content = BIRTHDAY_CONTENT.slides.birthday;
  const [candlesOut, setCandlesOut] = useState(false);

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
    <div className="relative py-2 sm:py-4">
      <ConfettiLayer density="subtle" />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        {/* Left: Cake + Cheerful Mini Teddy Stage */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: MOTION_LANGUAGE.EASE_DREAMY }}
          className="lg:col-span-5 flex flex-col items-center justify-center order-2 lg:order-1"
        >
          <div className="relative flex items-end justify-center px-4 pt-4 pb-2 rounded-3xl bg-gradient-to-b from-[#FFE5EC]/60 via-[#FFF9F2]/80 to-[#FFDCCB]/45 border border-[#BD7892]/18">
            <BirthdayCake className="w-48 h-48 sm:w-56 sm:h-56" candlesOut={candlesOut} />
            <div className="-ml-10 -mb-2 shrink-0">
              <Teddy
                state="celebration"
                size="sm"
                label="Cheerful plush teddy bear celebrating beside Sonakshi's birthday cake"
              />
            </div>
          </div>
          <motion.button type="button" whileTap={prefersReducedMotion ? undefined : { scale: 0.94 }} onClick={() => setCandlesOut((value) => !value)} className="mt-3 rounded-full border border-[#BD7892]/35 bg-white/80 px-4 py-2 text-sm font-bold text-[#96506C] shadow-sm hover:bg-[#FFE5EC]">{candlesOut ? '✨ Light the candles again' : '💨 Make a wish & blow!'}</motion.button>
          <p className="mt-2 font-hand text-xl text-[#96506C]" role="status">{candlesOut ? 'Your wish is on its way! 💗' : 'Tap the button when you are ready!'} </p>
          <p className="mt-3 font-hand text-2xl text-[#96506C] flex items-center gap-1.5">
            <SparkleStar className="w-4 h-4 text-[#BD7892]" />
            <span>{content.signature}</span>
            <SparkleStar className="w-4 h-4 text-[#BD7892]" />
          </p>
        </motion.div>

        {/* Right: Warm Birthday Wish Copy */}
        <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left order-1 lg:order-2">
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
            {...reveal(0.16)}
            className="mt-5 text-lg sm:text-[19px] font-medium leading-relaxed text-[#573D4A] max-w-xl"
          >
            {content.lead}
          </motion.p>

          <motion.p
            {...reveal(0.24)}
            className="mt-4 text-base leading-relaxed text-[#654B58] max-w-xl"
          >
            {content.body}
          </motion.p>

          {/* Subtle clean divider & unboxed wish keywords */}
          <motion.div
            {...reveal(0.32)}
            className="mt-6 pt-5 border-t border-[#BD7892]/20 w-full max-w-lg flex flex-wrap items-center justify-center lg:justify-start gap-x-3 gap-y-1 text-sm font-semibold text-[#96506C]"
          >
            <span></span>
            <span aria-hidden="true"></span>
            <span></span>
            <span aria-hidden="true"></span>
            <span></span>
            <span aria-hidden="true"></span>
            <span></span>
          </motion.div>
        </div>
      </div>
    </div>
  );
};
