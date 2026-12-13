import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { BIRTHDAY_CONTENT } from '../data/birthdayContent';
import { MOTION_LANGUAGE } from '../data/atmosphereConfig';
import { resolveSiteImage } from '../data/siteImages';
import { Teddy } from '../components/Teddy/Teddy';
import {
  FlowerMotif,
  RibbonBow,
  SparkleStar,
} from '../components/Decorations/Decorations';

function readSavedAppreciationImage(): string | null {
  return resolveSiteImage('appreciation');
}

export const AppreciationSlide: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const content = BIRTHDAY_CONTENT.slides.appreciation;
  const [openedCard, setOpenedCard] = useState<number | null>(null);
  const [savedImageSrc] = useState<string | null>(() =>
    readSavedAppreciationImage()
  );
  const [hasImageLoadError, setHasImageLoadError] = useState(false);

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

          <motion.h2
            {...reveal(0.06)}
            className="mt-3 text-3xl sm:text-5xl font-semibold text-[#4A3340] leading-[1.15]"
          >
            {content.heading}
          </motion.h2>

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
          <div className="mt-6 sm:mt-7 w-full grid grid-cols-1 sm:grid-cols-3 gap-3.5 sm:gap-4 text-left">
            {content.highlights.map((item, idx) => {
              const isOpened = openedCard === idx;
              return (
                <motion.button
                  key={item.label}
                  type="button"
                  aria-expanded={isOpened}
                  onClick={() => setOpenedCard(isOpened ? null : idx)}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                  {...reveal(0.36 + idx * 0.08)}
                  className={`card-dreamy-hover text-left rounded-2xl border p-4 min-h-[52px] focus-visible:outline-[#96506C] ${
                    isOpened
                      ? 'border-[#96506C]/45 bg-[#FFF5F8] shadow-[0_12px_24px_-16px_rgba(150,80,108,0.28)]'
                      : 'bg-[#FFFDF9]/90 border-[#BD7892]/20'
                  }`}
                >
                  <span className="flex items-center justify-between gap-2">
                    <span className="font-serif text-base font-semibold text-[#96506C]">{item.label}</span>
                    <span aria-hidden="true" className="text-lg">{isOpened ? '💖' : '✨'}</span>
                  </span>
                  <span className="mt-1.5 block text-sm leading-relaxed text-[#654B58]">{item.text}</span>
                  {isOpened && (
                    <motion.span
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-2 block font-hand text-lg text-[#96506C]"
                    >
                      A little appreciation note, just for you! 🌷
                    </motion.span>
                  )}
                  <span className="mt-2 block text-[0.7rem] font-bold tracking-wide text-[#A06C82]">
                    {isOpened ? 'TAP TO TUCK AWAY' : 'TAP TO OPEN'}
                  </span>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Right: Soft lavender-blush portrait with saved photo or plush Teddy */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 8 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{
            duration: prefersReducedMotion ? 0.08 : 0.44,
            delay: prefersReducedMotion ? 0 : 0.16,
            ease: MOTION_LANGUAGE.EASE_DREAMY,
          }}
          className="lg:col-span-5 flex items-center justify-center w-full"
        >
          <div className="card-dreamy-hover relative w-full max-w-[280px] sm:max-w-[304px] min-h-[268px] sm:min-h-[320px] rounded-[2.25rem] sm:rounded-[2.5rem] bg-gradient-to-tr from-[#EAE2FF]/70 via-[#FFF9F2] to-[#FFE5EC]/75 border border-[#BD7892]/20 flex flex-col items-center justify-center p-5 sm:p-6">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2" aria-hidden="true">
              <RibbonBow className="w-10 h-6" />
            </div>
            <div className="absolute top-5 right-5 text-[#BD7892]/75 animate-twinkle" aria-hidden="true">
              <SparkleStar className="w-5 h-5" />
            </div>
            <div className="absolute bottom-5 left-5 opacity-85" aria-hidden="true">
              <FlowerMotif className="w-8 h-8 sm:w-9 sm:h-9" />
            </div>

            {savedImageSrc && !hasImageLoadError ? (
              <div className="relative z-10 w-44 h-44 sm:w-56 sm:h-56 rounded-[1.75rem] p-2 bg-gradient-to-br from-[#FFFDFB] via-[#FFF8F2] to-[#EAE2FF]/70 border border-[#BD7892]/30 shadow-[0_14px_28px_-16px_rgba(101,75,88,0.28)] overflow-hidden">
                <img
                  src={savedImageSrc}
                  alt="Appreciation keepsake photo"
                  onError={() => setHasImageLoadError(true)}
                  className="w-full h-full object-cover object-[50%_22%] rounded-[1.25rem] block select-none"
                  data-testid="appreciation-custom-image"
                />
              </div>
            ) : (
              <Teddy
                state="sitting"
                expression="smiling"
                size="lg"
                className="w-36 h-36 sm:w-52 sm:h-52"
                label="Plush teddy bear sitting peacefully beside the appreciation message"
              />
            )}

            <p className="mt-2 font-hand text-2xl text-[#96506C]">
              always shine bright
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
