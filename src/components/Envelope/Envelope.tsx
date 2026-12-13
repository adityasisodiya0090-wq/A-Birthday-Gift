import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { MOTION_LANGUAGE } from '../../data/atmosphereConfig';
import {
  ENVELOPE_TIMINGS,
  canStartEnvelopeOpen,
  canReplayEnvelope,
  isEnvelopeTransitioning,
  isEnvelopeFlapOpen,
  isLetterEmerging,
  type EnvelopeStage,
} from './envelopeState';
import { LetterCard, type LetterContent } from './LetterCard';
import {
  FlowerMotif,
  HeartMotif,
  SparkleStar,
} from '../Decorations/Decorations';

export type { LetterContent, EnvelopeStage };

export interface EnvelopeProps {
  isOpen: boolean;
  onToggle?: () => void;
  onStageChange?: (stage: EnvelopeStage) => void;
  interactive?: boolean;
  openLabel?: string;
  closeLabel?: string;
  closedPrompt?: string;
  closedHint?: string;
  letter?: LetterContent;
  compact?: boolean;
}

export const Envelope: React.FC<EnvelopeProps> = ({
  isOpen,
  onToggle,
  onStageChange,
  interactive = true,
  openLabel = 'Open your letter',
  closeLabel = 'Replay envelope',
  closedPrompt = 'A little letter for you...',
  closedHint = 'Tap the envelope or heart seal to open',
  letter,
  compact = false,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const uid = React.useId().replace(/:/g, '');
  const [stage, setStage] = useState<EnvelopeStage>(isOpen ? 'open' : 'closed');
  const timersRef = useRef<number[]>([]);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  useEffect(() => {
    return () => clearTimers();
  }, [clearTimers]);

  // Keep internal stage synchronized if parent resets `isOpen` externally (e.g. Replay from Finale)
  const prevIsOpenRef = useRef(isOpen);
  useEffect(() => {
    const wasOpen = prevIsOpenRef.current;
    prevIsOpenRef.current = isOpen;

    if (!isOpen && wasOpen) {
      clearTimers();
      setStage('closed');
    } else if (isOpen && stage === 'closed') {
      setStage('open');
    }
  }, [clearTimers, isOpen, stage]);

  useEffect(() => {
    onStageChange?.(stage);
  }, [onStageChange, stage]);

  const handleOpenSequence = useCallback(() => {
    if (!interactive || !canStartEnvelopeOpen(stage)) {
      return;
    }

    clearTimers();

    if (prefersReducedMotion) {
      setStage('open');
      if (!isOpen) onToggle?.();
      return;
    }

    // 1. Heart seal reacts
    setStage('seal-react');

    // 2. Envelope flap opens naturally
    timersRef.current.push(
      window.setTimeout(() => {
        setStage('flap-open');
      }, ENVELOPE_TIMINGS.SEAL_REACT_MS)
    );

    // 3. Folded letter emerges smoothly from pocket
    timersRef.current.push(
      window.setTimeout(() => {
        setStage('letter-emerge');
      }, ENVELOPE_TIMINGS.FLAP_OPEN_MS)
    );

    // 4. Letter unfolds and reveals full message
    timersRef.current.push(
      window.setTimeout(() => {
        setStage('open');
        if (!isOpen) onToggle?.();
      }, ENVELOPE_TIMINGS.LETTER_EMERGE_MS)
    );
  }, [clearTimers, interactive, isOpen, onToggle, prefersReducedMotion, stage]);

  const handleReplayEnvelope = useCallback(() => {
    if (!interactive || !canReplayEnvelope(stage)) {
      return;
    }
    clearTimers();
    setStage('closed');
    if (isOpen) onToggle?.();
  }, [clearTimers, interactive, isOpen, onToggle, stage]);

  const compactDuration = prefersReducedMotion ? 0.05 : 0.5;

  // Compact unlock-celebration envelope (preserved for PinScreen)
  if (compact) {
    return (
      <div className="relative flex flex-col items-center justify-center">
        <div
          className="relative w-44 h-28 sm:w-52 sm:h-32"
          style={{ perspective: '600px' }}
        >
          <motion.div
            className="absolute inset-x-4 bottom-4 h-24 rounded-xl bg-[#FFFDF8] border border-[#BD7892]/30 shadow-md flex flex-col items-center justify-center px-3 text-center z-10"
            initial={false}
            animate={
              isOpen
                ? { y: -42, opacity: 1, scale: 1 }
                : { y: 4, opacity: 0, scale: 0.92 }
            }
            transition={{ duration: compactDuration, ease: MOTION_LANGUAGE.EASE_DREAMY }}
          >
            <HeartMotif className="w-5 h-5 text-[#BD7892] mb-1" />
            <span className="font-hand text-xl text-[#4A3340] leading-none">
              Happy Birthday!
            </span>
          </motion.div>

          <AnimatePresence>
            {isOpen && !prefersReducedMotion && (
              <>
                <motion.div
                  className="absolute -top-6 left-4 text-[#BD7892] z-30"
                  initial={{ opacity: 0, y: 12, scale: 0.6 }}
                  animate={{ opacity: [0, 1, 0], y: -32, scale: 1.1 }}
                  transition={{ duration: 1.1, ease: 'easeOut' }}
                >
                  <HeartMotif className="w-5 h-5" />
                </motion.div>
                <motion.div
                  className="absolute -top-8 right-5 text-[#E597B4] z-30"
                  initial={{ opacity: 0, y: 12, scale: 0.6 }}
                  animate={{ opacity: [0, 1, 0], y: -36, scale: 1.15 }}
                  transition={{ duration: 1.15, delay: 0.12, ease: 'easeOut' }}
                >
                  <SparkleStar className="w-5 h-5" />
                </motion.div>
                <motion.div
                  className="absolute -top-4 left-1/2 -translate-x-1/2 text-[#FFDCCB] z-30"
                  initial={{ opacity: 0, y: 8, scale: 0.6 }}
                  animate={{ opacity: [0, 1, 0], y: -40, scale: 1.1 }}
                  transition={{ duration: 1.2, delay: 0.2, ease: 'easeOut' }}
                >
                  <SparkleStar className="w-4 h-4" />
                </motion.div>
              </>
            )}
          </AnimatePresence>

          <div className="relative w-full h-full rounded-2xl bg-[#FFF7F1] border border-[#BD7892]/35 shadow-lg overflow-hidden z-20">
            <svg viewBox="0 0 200 124" className="w-full h-full" aria-hidden="true">
              <path d="M0 124 L82 64 L0 6 Z" fill="#FFE8F0" />
              <path d="M200 124 L118 64 L200 6 Z" fill="#FFE8F0" />
              <path d="M0 124 L100 56 L200 124 Z" fill="#FFF2F6" stroke="#E5B9C9" strokeWidth="1.2" />
            </svg>
          </div>

          <motion.div
            className="absolute top-0 inset-x-0 origin-top z-30 pointer-events-none"
            initial={false}
            animate={{ rotateX: isOpen ? 165 : 0 }}
            transition={{ duration: compactDuration, ease: MOTION_LANGUAGE.EASE_DREAMY }}
            style={{ transformStyle: 'preserve-3d' }}
          >
            <svg viewBox="0 0 200 72" className="w-full h-auto drop-shadow-sm" aria-hidden="true">
              <path
                d="M4 4 Q100 72 196 4 Z"
                fill="#F8D6E3"
                stroke="#BD7892"
                strokeWidth="1.6"
              />
              {!isOpen && <circle cx="100" cy="40" r="11" fill="#BD7892" />}
            </svg>
          </motion.div>
        </div>
      </div>
    );
  }

  const flapOpen = isEnvelopeFlapOpen(stage);
  const letterEmerging = isLetterEmerging(stage);
  const sealReacting = stage === 'seal-react';
  const busy = isEnvelopeTransitioning(stage);

  return (
    <div
      className="w-full max-w-xl mx-auto flex flex-col items-center"
      data-envelope-stage={stage}
    >
      <AnimatePresence mode="wait">
        {stage === 'open' && letter ? (
          <LetterCard
            key="letter-unfolded"
            letter={letter}
            onReplay={handleReplayEnvelope}
            replayLabel={closeLabel}
            interactive={interactive}
          />
        ) : (
          <motion.div
            key="envelope-interactive-stage"
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -12, scale: 0.97 }}
            transition={{ duration: 0.3, ease: MOTION_LANGUAGE.EASE_DREAMY }}
            className="w-full max-w-md flex flex-col items-center"
          >
            {/* Small friendly prompt above the floating envelope */}
            <p className="font-hand text-2xl sm:text-[1.8rem] text-[#96506C] mb-3 sm:mb-4 text-center">
              {closedPrompt}
            </p>

            {/* Centered pastel envelope with floral & sparkle accents */}
            <div
              className={`relative w-full max-w-[368px] pt-8 px-1 sm:px-0 ${
                stage === 'closed' && !prefersReducedMotion ? 'animate-float-slow' : ''
              }`}
            >
              {/* Small decorative flowers & sparkles around envelope */}
              <div
                className="pointer-events-none absolute top-3 left-0 sm:-left-5 z-30 opacity-85"
                aria-hidden="true"
              >
                <FlowerMotif className="w-7 h-7 sm:w-9 sm:h-9" />
              </div>
              <div
                className="pointer-events-none absolute bottom-3 right-0 sm:-right-4 z-30 opacity-85"
                aria-hidden="true"
              >
                <FlowerMotif className="w-7 h-7" />
              </div>
              <div
                className="pointer-events-none absolute top-4 right-2 text-[#D58EA9] animate-twinkle z-30"
                aria-hidden="true"
              >
                <SparkleStar className="w-4 h-4" />
              </div>
              <div
                className="pointer-events-none absolute -bottom-2 left-6 text-[#E2A5BC] animate-twinkle z-30"
                style={{ animationDelay: '1.1s' }}
                aria-hidden="true"
              >
                <SparkleStar className="w-3.5 h-3.5" />
              </div>

              {/* Sparkle burst when heart seal reacts */}
              <AnimatePresence>
                {(sealReacting || letterEmerging) && !prefersReducedMotion && (
                  <>
                    <motion.span
                      className="pointer-events-none absolute top-2 left-1/3 text-[#BD7892] z-40"
                      initial={{ opacity: 0, y: 18, scale: 0.5 }}
                      animate={{ opacity: [0, 1, 0], y: -22, scale: 1.15 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.75, ease: 'easeOut' }}
                      aria-hidden="true"
                    >
                      <HeartMotif className="w-4 h-4" />
                    </motion.span>
                    <motion.span
                      className="pointer-events-none absolute top-0 right-1/3 text-[#E597B4] z-40"
                      initial={{ opacity: 0, y: 18, scale: 0.5 }}
                      animate={{ opacity: [0, 1, 0], y: -26, scale: 1.2 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.8, delay: 0.08, ease: 'easeOut' }}
                      aria-hidden="true"
                    >
                      <SparkleStar className="w-4 h-4" />
                    </motion.span>
                  </>
                )}
              </AnimatePresence>

              <button
                type="button"
                onClick={handleOpenSequence}
                disabled={!interactive || busy}
                aria-expanded="false"
                aria-label="Open the birthday envelope"
                style={{ perspective: '950px' }}
                className="group relative w-full aspect-[16/11] rounded-3xl focus-visible:outline-[#96506C] disabled:cursor-default text-left block transition-transform duration-150 active:scale-[0.985]"
              >
                {/* Back interior pocket of envelope */}
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-b from-[#FCE6EE] to-[#FFF8F2] border border-[#BD7892]/32 shadow-[0_24px_48px_-22px_rgba(101,75,88,0.28)] transition-shadow duration-200 sm:group-hover:shadow-[0_30px_54px_-20px_rgba(150,80,108,0.34)]" />

                {/* Emerging folded cream letter inside the envelope */}
                <motion.div
                  aria-hidden="true"
                  initial={false}
                  animate={
                    letterEmerging
                      ? { y: -54, opacity: 1, scale: 1 }
                      : flapOpen
                        ? { y: -12, opacity: 0.96, scale: 0.98 }
                        : { y: 14, opacity: 0, scale: 0.95 }
                  }
                  transition={{
                    duration: prefersReducedMotion ? 0.05 : 0.44,
                    ease: MOTION_LANGUAGE.EASE_DREAMY,
                  }}
                  className="absolute inset-x-5 top-5 bottom-6 rounded-2xl bg-[#FFFDF8] border border-[#BD7892]/28 shadow-md px-5 py-4 flex flex-col justify-start z-10 pointer-events-none"
                >
                  <div className="flex items-center justify-between border-b border-[#BD7892]/15 pb-2">
                    <span className="font-hand text-2xl text-[#96506C]">
                      {letter?.salutation ?? 'Heyy Sonakshi!'}
                    </span>
                    <HeartMotif className="w-4 h-4 text-[#BD7892]/75" />
                  </div>
                  <div className="mt-2.5 space-y-2 opacity-60">
                    <span className="block h-2 w-4/5 rounded-full bg-[#BD7892]/22" />
                    <span className="block h-2 w-3/5 rounded-full bg-[#BD7892]/18" />
                    <span className="block h-2 w-2/3 rounded-full bg-[#BD7892]/15" />
                  </div>
                </motion.div>

                {/* Front envelope body & side/bottom folds (covers lower half of emerging letter) */}
                <div className="absolute inset-0 rounded-3xl overflow-hidden z-20 pointer-events-none">
                  <svg
                    viewBox="0 0 368 253"
                    className="w-full h-full block"
                    aria-hidden="true"
                  >
                    <defs>
                      <linearGradient id={`env-side-l-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#FFEBF2" />
                        <stop offset="100%" stopColor="#FFF7F2" />
                      </linearGradient>
                      <linearGradient id={`env-bottom-${uid}`} x1="50%" y1="0%" x2="50%" y2="100%">
                        <stop offset="0%" stopColor="#FFF9F4" />
                        <stop offset="100%" stopColor="#FCE7EF" />
                      </linearGradient>
                    </defs>
                    {/* Left & right side flaps */}
                    <path d="M0 2 L164 128 L0 253 Z" fill={`url(#env-side-l-${uid})`} />
                    <path d="M368 2 L204 128 L368 253 Z" fill={`url(#env-side-l-${uid})`} />
                    {/* Bottom pocket triangle */}
                    <path
                      d="M0 253 L184 116 L368 253 Z"
                      fill={`url(#env-bottom-${uid})`}
                      stroke="#E3B5C6"
                      strokeWidth="1.4"
                    />
                    {/* Delicate inner border line */}
                    <rect
                      x="1"
                      y="1"
                      width="366"
                      height="251"
                      rx="23"
                      fill="none"
                      stroke="#BD7892"
                      strokeOpacity="0.28"
                      strokeWidth="1.4"
                    />
                  </svg>

                  {/* Handwritten stamp at bottom of envelope */}
                  <span className="absolute bottom-3.5 left-1/2 -translate-x-1/2 font-hand text-xl text-[#654B58] whitespace-nowrap">
                    For Sonakshi ♡
                  </span>
                </div>

                {/* Top hinged envelope flap with smooth 3D rotation */}
                <motion.div
                  aria-hidden="true"
                  initial={false}
                  animate={{
                    rotateX: flapOpen ? 172 : 0,
                  }}
                  transition={{
                    duration: prefersReducedMotion ? 0.05 : 0.42,
                    ease: MOTION_LANGUAGE.EASE_DREAMY,
                  }}
                  style={{
                    transformOrigin: 'top center',
                    zIndex: flapOpen ? 5 : 30,
                  }}
                  className="absolute top-0 inset-x-0 pointer-events-none"
                >
                  <svg
                    viewBox="0 0 368 148"
                    className="w-full h-auto block drop-shadow-[0_6px_12px_rgba(101,75,88,0.12)]"
                  >
                    <defs>
                      <linearGradient id={`env-flap-grad-${uid}`} x1="50%" y1="0%" x2="50%" y2="100%">
                        <stop offset="0%" stopColor="#F9D2E0" />
                        <stop offset="100%" stopColor="#FDE7EF" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M4 2 Q184 146 364 2 Z"
                      fill={`url(#env-flap-grad-${uid})`}
                      stroke="#D191A9"
                      strokeWidth="1.5"
                    />
                    <path
                      d="M22 8 Q184 132 346 8"
                      stroke="#FFFDF9"
                      strokeWidth="1.5"
                      strokeDasharray="5 5"
                      fill="none"
                      opacity="0.88"
                    />
                  </svg>
                </motion.div>

                {/* Delicate Dusty-Rose Heart Wax Seal */}
                <motion.span
                  aria-hidden="true"
                  initial={false}
                  animate={
                    flapOpen
                      ? { scale: 0.4, opacity: 0, y: -14 }
                      : sealReacting
                        ? { scale: [1, 1.22, 0.92], opacity: 1, y: -2 }
                        : { scale: 1, opacity: 1, y: 0 }
                  }
                  transition={{
                    duration: sealReacting ? 0.22 : 0.26,
                    ease: MOTION_LANGUAGE.EASE_DREAMY,
                  }}
                  className="absolute left-1/2 top-[51%] -translate-x-1/2 -translate-y-1/2 z-40 w-14 h-14 rounded-full bg-[#96506C] text-[#FFF9F2] border-2 border-[#F8C8D8]/60 shadow-[0_8px_18px_-6px_rgba(150,80,108,0.55)] flex items-center justify-center transition-all duration-200 sm:group-hover:scale-108 sm:group-hover:shadow-[0_0_0_7px_rgba(248,200,216,0.48)]"
                >
                  <HeartMotif className="w-6 h-6" />
                </motion.span>
              </button>
            </div>

            <p className="mt-4 text-sm text-[#7E6170] text-center">
              {busy ? 'Opening your note...' : closedHint}
            </p>

            {interactive && (
              <button
                type="button"
                onClick={handleOpenSequence}
                disabled={busy}
                aria-expanded="false"
                className="btn-dreamy-primary mt-3 min-h-[48px] px-6 py-2.5 rounded-2xl bg-[#96506C] text-[#FFF9F2] text-sm font-semibold shadow-sm whitespace-nowrap shrink-0 disabled:opacity-60"
              >
                {busy ? 'Opening...' : openLabel}
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
