import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { BIRTHDAY_CONTENT } from '../data/birthdayContent';
import { MOTION_LANGUAGE } from '../data/atmosphereConfig';
import { resolveSiteImage } from '../data/siteImages';
import { Teddy } from '../components/Teddy/Teddy';
import {
  FlowerMotif,
  HeartMotif,
  RibbonBow,
  SoftCloud,
  SparkleStar,
} from '../components/Decorations/Decorations';

function readSavedFriendshipImage(): string | null {
  return resolveSiteImage('friendship');
}

export const FriendshipSlide: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const content = BIRTHDAY_CONTENT.slides.friendship;
  const [savedImageSrc] = useState<string | null>(() => readSavedFriendshipImage());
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
    <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center py-2 sm:py-4">
      {/* Left: Gradually revealed, genuine friendship message */}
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
          {content.paragraphs.map((paragraph, idx) => (
            <motion.p key={idx} {...reveal(0.22 + idx * 0.1)}>
              {paragraph}
            </motion.p>
          ))}
        </div>

        {/* Quiet unboxed friendship touchpoints */}
        <motion.div
          {...reveal(0.42)}
          className="mt-6 pt-4 border-t border-[#BD7892]/20 w-full max-w-lg flex flex-wrap items-center justify-center lg:justify-start gap-x-3 gap-y-1 text-sm font-semibold text-[#96506C]"
        >
          {content.moments.map((moment, idx) => (
            <React.Fragment key={moment}>
              {idx > 0 && <span aria-hidden="true">·</span>}
              <span>{moment}</span>
            </React.Fragment>
          ))}
        </motion.div>

        <motion.p
          {...reveal(0.5)}
          className="mt-4 font-hand text-2xl sm:text-[1.7rem] text-[#96506C]"
        >
          {content.handwrittenNote} ♡
        </motion.p>
      </div>

      {/* Right: Cozy scrapbook vignette with saved friendship photo or plush Teddy */}
      <motion.div
        initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 8 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{
          duration: prefersReducedMotion ? 0.08 : 0.44,
          delay: prefersReducedMotion ? 0 : 0.14,
          ease: MOTION_LANGUAGE.EASE_DREAMY,
        }}
        className="lg:col-span-5 flex items-center justify-center"
      >
        <div className="card-dreamy-hover relative w-full max-w-[320px] rounded-[2rem] bg-gradient-to-br from-[#FFF9F2] via-[#FFE5EC]/60 to-[#FFDCCB]/55 border border-[#BD7892]/20 p-5 sm:p-8 flex flex-col items-center text-center">
          <div className="absolute -top-3.5 right-8" aria-hidden="true">
            <RibbonBow className="w-11 h-7" />
          </div>
          <div className="absolute top-6 left-5 opacity-75" aria-hidden="true">
            <SoftCloud className="w-14 h-8" />
          </div>
          <div className="absolute top-12 right-6 text-[#D894AE]/70 animate-twinkle" aria-hidden="true">
            <SparkleStar className="w-4 h-4" />
          </div>
          <div className="absolute bottom-5 right-5 opacity-80" aria-hidden="true">
            <FlowerMotif className="w-8 h-8" />
          </div>

          {savedImageSrc && !hasImageLoadError ? (
            <div className="relative z-10 w-44 h-44 sm:w-56 sm:h-56 rounded-[1.5rem] p-2 bg-gradient-to-br from-[#FFFDFB] via-[#FFF8F2] to-[#FFE5EC]/70 border border-[#BD7892]/30 shadow-[0_14px_28px_-16px_rgba(101,75,88,0.28)] overflow-hidden">
              <img
                src={savedImageSrc}
                alt="Friendship keepsake photo"
                onError={() => setHasImageLoadError(true)}
                className="w-full h-full object-cover object-[50%_22%] rounded-[1.05rem] block select-none"
                data-testid="friendship-custom-image"
              />
            </div>
          ) : (
            <Teddy
              state="love"
              size="lg"
              className="w-36 h-36 sm:w-52 sm:h-52"
              label="Plush teddy bear holding a small pink heart for our friendship"
            />
          )}

          <div className="mt-4 pt-3 border-t border-[#BD7892]/20 w-full flex items-center justify-center gap-2 text-sm text-[#7E6170]">
            <HeartMotif className="w-4 h-4 text-[#BD7892] shrink-0" />
            <span>Glad our paths crossed</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
