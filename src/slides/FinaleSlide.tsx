import React, { useState, useCallback, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { BIRTHDAY_CONTENT } from '../data/birthdayContent';
import { PERSONAL_PHOTO_CONFIG } from '../data/personalPhotoConfig';
import { MOTION_LANGUAGE } from '../data/atmosphereConfig';
import { ScrapbookPhotoFrame } from '../components/ScrapbookPhoto/ScrapbookPhotoFrame';
import {
  FinaleCelebrationLayer,
  WishBurstEffect,
} from '../components/FinaleCelebration/FinaleCelebrationLayer';
import {
  WISH_COOLDOWN_MS,
  WISH_MESSAGES,
  canTriggerWish,
  pickNextWishIndex,
} from '../components/FinaleCelebration/finaleWishLogic';
import { Teddy } from '../components/Teddy/Teddy';
import { SparkleStar } from '../components/Decorations/Decorations';

export interface FinaleSlideProps {
  onReplay: () => void;
  /**
   * Optional direct source override for Slide 8's single photograph.
   * Defaults to the centralized `PERSONAL_PHOTO_CONFIG.src`.
   */
  photoSrc?: string | null;
}

export const FinaleSlide: React.FC<FinaleSlideProps> = ({
  onReplay,
  photoSrc,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const content = BIRTHDAY_CONTENT.slides.finale;

  const [wishBurstId, setWishBurstId] = useState(0);
  const [wishMessageIndex, setWishMessageIndex] = useState<number | null>(null);
  const [isWishCoolingDown, setIsWishCoolingDown] = useState(false);

  const lastWishTimeRef = useRef<number | null>(null);
  const cooldownTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (cooldownTimerRef.current !== null) {
        window.clearTimeout(cooldownTimerRef.current);
      }
    };
  }, []);

  const handleMakeWish = useCallback(() => {
    const now = Date.now();
    if (!canTriggerWish(now, lastWishTimeRef.current, WISH_COOLDOWN_MS)) {
      return;
    }

    lastWishTimeRef.current = now;
    setIsWishCoolingDown(true);
    setWishBurstId((prev) => prev + 1);
    setWishMessageIndex((prev) => pickNextWishIndex(prev, WISH_MESSAGES.length));

    if (cooldownTimerRef.current !== null) {
      window.clearTimeout(cooldownTimerRef.current);
    }
    cooldownTimerRef.current = window.setTimeout(() => {
      setIsWishCoolingDown(false);
    }, WISH_COOLDOWN_MS);
  }, []);

  const handleReplayClick = useCallback(() => {
    if (cooldownTimerRef.current !== null) {
      window.clearTimeout(cooldownTimerRef.current);
    }
    lastWishTimeRef.current = null;
    setWishBurstId(0);
    setWishMessageIndex(null);
    setIsWishCoolingDown(false);
    onReplay();
  }, [onReplay]);

  const reveal = (delay: number) => ({
    initial: prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 },
    animate: { opacity: 1, y: 0 },
    transition: {
      duration: prefersReducedMotion ? 0.08 : 0.4,
      delay: prefersReducedMotion ? 0 : delay,
      ease: MOTION_LANGUAGE.EASE_DREAMY,
    },
  });

  const activeWishMessage =
    wishMessageIndex !== null ? WISH_MESSAGES[wishMessageIndex] : null;

  return (
    <div
      className="relative py-1 sm:py-1.5"
      data-finale-composition="grand-birthday-finale"
    >
      {/* Steps 5–7: Floating balloons, gentle confetti, twinkling stars & soft ribbons */}
      <FinaleCelebrationLayer />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
        {/* Steps 1–2: ONE Prominent Scrapbook Photograph Centerpiece */}
        <div className="lg:col-span-5 flex items-center justify-center">
          <ScrapbookPhotoFrame
            photo={PERSONAL_PHOTO_CONFIG}
            srcOverride={photoSrc}
          />
        </div>

        {/* Steps 3, 4 & 8: Highlighted Birthday Typography, Plush Teddy Celebration & Interactive Actions */}
        <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left">
          <motion.p
            {...reveal(0.34)}
            className="text-xs sm:text-sm font-semibold tracking-wide text-[#96506C]"
          >
            {content.kicker}
          </motion.p>

          {/* Step 4: Main Birthday Heading fades & scales smoothly into view */}
          <motion.h1
            initial={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 12, scale: 0.94 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{
              duration: prefersReducedMotion ? 0.1 : 0.48,
              delay: prefersReducedMotion ? 0 : 0.4,
              ease: MOTION_LANGUAGE.EASE_DREAMY,
            }}
            className="mt-1.5 text-[1.65rem] sm:text-[2.45rem] lg:text-[2.6rem] font-bold tracking-[0.015em] text-[#4A3340] leading-[1.12]"
          >
            {content.heading}
          </motion.h1>

          <motion.p
            {...reveal(0.5)}
            className="mt-1.5 font-hand text-[1.5rem] sm:text-[1.95rem] text-[#96506C] leading-snug"
          >
            {content.supportingLine}
          </motion.p>

          {/* Step 8 + Step 3: Final personal birthday message paired beside celebratory plush Teddy */}
          <div className="mt-3.5 flex flex-col sm:flex-row items-center lg:items-end justify-between gap-4 sm:gap-5 w-full">
            <motion.div
              {...reveal(0.66)}
              className="flex-1 min-w-0"
            >
              <p className="text-[15px] sm:text-[15.5px] leading-[1.68] text-[#553D49]">
                {content.message}
              </p>

              <p className="mt-2.5 font-hand text-[1.45rem] sm:text-[1.6rem] text-[#96506C] leading-snug">
                {content.handwrittenClosing.replace(' ♡', '\u00A0♡')}
              </p>
            </motion.div>

            {/* Step 3: SAME consistent plush Teddy with pastel balloons & tiny party hat */}
            <motion.div
              initial={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: 14, scale: 0.92 }
              }
              animate={
                isWishCoolingDown && !prefersReducedMotion
                  ? { opacity: 1, y: [0, -6, 0], scale: [1, 1.04, 1] }
                  : { opacity: 1, y: 0, scale: 1 }
              }
              transition={{
                duration: prefersReducedMotion ? 0.1 : isWishCoolingDown ? 0.55 : 0.45,
                delay: prefersReducedMotion || isWishCoolingDown ? 0 : 0.3,
                ease: MOTION_LANGUAGE.EASE_DREAMY,
              }}
              className="shrink-0 pt-3 sm:pt-3 pr-1"
            >
              <Teddy
                state="balloons"
                expression={isWishCoolingDown ? 'excited' : 'bright'}
                partyHat={true}
                festiveBounce={true}
                size="sm"
                label="Plush teddy bear wearing a tiny pastel birthday party hat and holding colourful balloons to celebrate Sonakshi"
              />
            </motion.div>
          </div>

          {/* Interactive Birthday Wish + Replay Controls */}
          <motion.div
            {...reveal(0.74)}
            className="mt-5 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-center lg:justify-start gap-2.5 sm:gap-3 w-full"
          >
            <div className="relative flex sm:inline-flex w-full sm:w-auto">
              <WishBurstEffect burstId={wishBurstId} />
              <button
                type="button"
                onClick={handleMakeWish}
                disabled={isWishCoolingDown}
                data-testid="make-wish-button"
                className={`btn-dreamy-primary inline-flex items-center justify-center gap-1.5 w-full sm:w-auto min-h-[48px] px-5 py-2.5 rounded-2xl bg-[#96506C] text-[#FFF9F2] text-sm sm:text-[15px] font-semibold whitespace-nowrap shrink-0 disabled:opacity-85 ${
                  isWishCoolingDown
                    ? 'shadow-[0_0_0_5px_rgba(248,200,216,0.52),0_10px_24px_-10px_rgba(150,80,108,0.55)]'
                    : 'shadow-[0_10px_24px_-10px_rgba(150,80,108,0.55)]'
                }`}
              >
                <span>{content.wishButtonLabel}</span>
              </button>
            </div>

            <button
              type="button"
              onClick={handleReplayClick}
              data-testid="replay-button"
              className="btn-dreamy-soft inline-flex items-center justify-center gap-1.5 w-full sm:w-auto min-h-[48px] px-5 py-2.5 rounded-2xl border border-[#BD7892]/38 bg-[#FFFDF9] text-[#654B58] text-sm sm:text-[15px] font-semibold whitespace-nowrap shrink-0"
            >
              <span>{content.replayLabel}</span>
            </button>
          </motion.div>

          {/* Lightweight interactive wish confirmation message (reserved space prevents layout jump) */}
          <div
            className="mt-3 min-h-[34px] w-full flex items-center justify-center lg:justify-start"
            role="status"
            aria-live="polite"
          >
            <AnimatePresence mode="wait">
              {activeWishMessage && (
                <motion.div
                  key={`${wishBurstId}-${activeWishMessage}`}
                  initial={
                    prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 6, scale: 0.97 }
                  }
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{
                    duration: prefersReducedMotion ? 0.08 : 0.3,
                    ease: MOTION_LANGUAGE.EASE_DREAMY,
                  }}
                  data-testid="wish-message"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#FFE5EC]/85 via-[#FFF9F2] to-[#EAE2FF]/75 border border-[#BD7892]/25 px-3.5 py-1.5 text-sm font-semibold text-[#7A3F57] shadow-xs"
                >
                  <SparkleStar className="w-3.5 h-3.5 shrink-0 text-[#BD7892]" aria-hidden="true" />
                  <span>{activeWishMessage}</span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
};
