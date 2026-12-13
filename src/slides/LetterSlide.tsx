import React, { useState, useCallback } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { BIRTHDAY_CONTENT } from '../data/birthdayContent';
import { MOTION_LANGUAGE } from '../data/atmosphereConfig';
import { Envelope, type EnvelopeStage } from '../components/Envelope/Envelope';
import { Teddy } from '../components/Teddy/Teddy';
import { MiniEnvelopeMotif, RibbonBow } from '../components/Decorations/Decorations';

export interface LetterSlideProps {
  isLetterOpen: boolean;
  onToggleLetter: () => void;
}

export const LetterSlide: React.FC<LetterSlideProps> = ({
  isLetterOpen,
  onToggleLetter,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [envelopeStage, setEnvelopeStage] = useState<EnvelopeStage>(
    isLetterOpen ? 'open' : 'closed'
  );
  const content = BIRTHDAY_CONTENT.slides.letter;

  const handleStageChange = useCallback((nextStage: EnvelopeStage) => {
    setEnvelopeStage(nextStage);
  }, []);

  const isOpeningOrOpen =
    isLetterOpen ||
    envelopeStage === 'letter-emerge' ||
    envelopeStage === 'open';

  return (
    <div className="relative py-2 sm:py-3 flex flex-col items-center">
      {/* Header row */}
      <div className="text-center max-w-xl mx-auto mb-5 sm:mb-7">
        <div className="inline-flex items-center justify-center gap-2 text-xs sm:text-sm font-semibold tracking-wide text-[#96506C]">
          <MiniEnvelopeMotif className="w-5 h-3.5" />
          <span>{content.kicker}</span>
        </div>
        <h1 className="mt-2.5 text-3xl sm:text-5xl font-semibold text-[#4A3340] leading-[1.15]">
          {content.heading}
        </h1>
      </div>

      {/* Main interactive stage */}
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
        {/* Teddy helper reacting gently when the letter opens */}
        <div className="lg:col-span-4 flex flex-col items-center justify-center order-2 lg:order-1">
          <motion.div
            animate={
              isOpeningOrOpen && !prefersReducedMotion
                ? { y: [0, -6, 0] }
                : { y: 0 }
            }
            transition={{ duration: 0.45, ease: MOTION_LANGUAGE.EASE_DREAMY }}
            className="relative flex flex-col items-center"
          >
            <RibbonBow className="w-9 h-5 mb-1 opacity-85" />
            <Teddy
              state="letter"
              expression={isOpeningOrOpen ? 'bright' : 'smiling'}
              size="md"
              envelopeOpen={isOpeningOrOpen}
              label={
                isOpeningOrOpen
                  ? 'Plush teddy bear reacting happily with an opened birthday envelope'
                  : 'Plush teddy bear holding a sealed birthday envelope for Sonakshi'
              }
            />
            <p className="mt-2 font-hand text-xl text-[#96506C] text-center whitespace-nowrap">
              {isOpeningOrOpen
                ? 'written straight from the heart ♡'
                : 'special delivery for you'}
            </p>
          </motion.div>
        </div>

        {/* Interactive Envelope & Emerging Personal Letter */}
        <div className="lg:col-span-8 order-1 lg:order-2 flex items-center justify-center">
          <Envelope
            isOpen={isLetterOpen}
            onToggle={onToggleLetter}
            onStageChange={handleStageChange}
            interactive
            closedPrompt={content.closedPrompt}
            closedHint={content.closedSubtleHint}
            openLabel={content.openButtonLabel}
            closeLabel={content.closeButtonLabel}
            letter={content.letter}
          />
        </div>
      </div>
    </div>
  );
};
