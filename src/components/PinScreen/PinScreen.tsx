import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { Delete, RotateCcw } from 'lucide-react';
import { APP_CONFIG } from '../../data/configuration';
import { BIRTHDAY_CONTENT } from '../../data/birthdayContent';
import {
  appendPinDigit,
  removeLastPinDigit,
  validatePin,
} from '../../utils/birthdayState';
import { Teddy } from '../Teddy/Teddy';
import { Envelope } from '../Envelope/Envelope';
import {
  AmbientBackdrop,
  HeartMotif,
  RibbonBow,
  SparkleStar,
} from '../Decorations/Decorations';

export interface PinScreenProps {
  onUnlockComplete: () => void;
}

type UnlockStage = 'idle' | 'react' | 'envelope-closed' | 'envelope-open';

const KEYPAD_ROWS = [
  ['1', '2', '3'],
  ['4', '5', '6'],
  ['7', '8', '9'],
] as const;

export const PinScreen: React.FC<PinScreenProps> = ({ onUnlockComplete }) => {
  const prefersReducedMotion = useReducedMotion();
  const [enteredPin, setEnteredPin] = useState('');
  const [isShaking, setIsShaking] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [unlockStage, setUnlockStage] = useState<UnlockStage>('idle');

  const isLockedRef = useRef(false);
  const timersRef = useRef<number[]>([]);

  const clearScheduledTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  useEffect(() => {
    return () => {
      clearScheduledTimers();
    };
  }, [clearScheduledTimers]);

  const scheduleTimer = useCallback((fn: () => void, delayMs: number) => {
    const id = window.setTimeout(fn, delayMs);
    timersRef.current.push(id);
  }, []);

  const triggerUnlockSequence = useCallback(() => {
    if (isLockedRef.current) return;
    isLockedRef.current = true;
    setErrorMessage(null);
    setUnlockStage('react');

    if (prefersReducedMotion) {
      setUnlockStage('envelope-open');
      scheduleTimer(() => {
        onUnlockComplete();
      }, APP_CONFIG.UNLOCK_TIMINGS.REDUCED_MOTION_TRANSITION_MS);
      return;
    }

    scheduleTimer(() => {
      setUnlockStage('envelope-closed');
    }, APP_CONFIG.UNLOCK_TIMINGS.ENVELOPE_PRESENT_MS);

    scheduleTimer(() => {
      setUnlockStage('envelope-open');
    }, APP_CONFIG.UNLOCK_TIMINGS.ENVELOPE_OPEN_MS);

    scheduleTimer(() => {
      onUnlockComplete();
    }, APP_CONFIG.UNLOCK_TIMINGS.TRANSITION_TO_WORLD_MS);
  }, [onUnlockComplete, prefersReducedMotion, scheduleTimer]);

  const handleDigitInput = useCallback(
    (digit: string) => {
      if (isLockedRef.current || isShaking || unlockStage !== 'idle') {
        return;
      }

      const nextPin = appendPinDigit(enteredPin, digit, APP_CONFIG.PIN_LENGTH);
      if (nextPin === enteredPin) {
        return;
      }

      setEnteredPin(nextPin);
      if (errorMessage) {
        setErrorMessage(null);
      }

      // Strictly validate only once all six digits are entered
      const result = validatePin(
        nextPin,
        APP_CONFIG.BIRTHDAY_PIN,
        APP_CONFIG.PIN_LENGTH
      );

      if (result === 'valid') {
        triggerUnlockSequence();
      } else if (result === 'invalid') {
        setIsShaking(true);
        setErrorMessage(BIRTHDAY_CONTENT.pinScreen.wrongPinMessage);
        scheduleTimer(() => {
          setIsShaking(false);
          setEnteredPin('');
        }, APP_CONFIG.PIN_ERROR_RESET_MS);
      }
    },
    [
      enteredPin,
      errorMessage,
      isShaking,
      scheduleTimer,
      triggerUnlockSequence,
      unlockStage,
    ]
  );

  const handleBackspace = useCallback(() => {
    if (isLockedRef.current || isShaking || unlockStage !== 'idle') {
      return;
    }
    setEnteredPin((prev) => removeLastPinDigit(prev));
  }, [isShaking, unlockStage]);

  const handleClear = useCallback(() => {
    if (isLockedRef.current || isShaking || unlockStage !== 'idle') {
      return;
    }
    setEnteredPin('');
    setErrorMessage(null);
  }, [isShaking, unlockStage]);

  // Allow desktop keyboard typing (0-9, Backspace, Escape) seamlessly alongside custom keypad
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (isLockedRef.current || unlockStage !== 'idle') {
        return;
      }
      if (/^\d$/.test(event.key)) {
        event.preventDefault();
        handleDigitInput(event.key);
      } else if (event.key === 'Backspace') {
        event.preventDefault();
        handleBackspace();
      } else if (event.key === 'Escape') {
        event.preventDefault();
        handleClear();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleBackspace, handleClear, handleDigitInput, unlockStage]);

  const isUnlocking = unlockStage !== 'idle';
  const teddyExpression =
    isShaking || errorMessage
      ? 'oops'
      : enteredPin.length > 0
        ? 'smiling'
        : 'calm';

  return (
    <main
      className="relative min-h-[100dvh] w-full bg-pin-dream flex items-center justify-center px-4 py-6 sm:px-6 sm:py-10 overflow-hidden"
      aria-label="Birthday PIN screen"
    >
      <AmbientBackdrop scene="pin" />

      <motion.section
        initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full max-w-4xl paper-card rounded-[2rem] p-5 sm:p-8 lg:p-10"
      >
        {/* Top subtle bow flourish */}
        <div className="flex justify-center mb-3 sm:mb-4" aria-hidden="true">
          <RibbonBow className="w-11 h-7 opacity-90" />
        </div>

        <AnimatePresence mode="wait">
          {isUnlocking ? (
            <motion.div
              key="unlock-celebration"
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="py-6 sm:py-10 flex flex-col items-center justify-center text-center min-h-[420px]"
              data-testid="unlock-celebration"
              aria-live="polite"
            >
              {/* Floating hearts & sparkles burst */}
              {!prefersReducedMotion && (
                <div className="relative w-full max-w-sm h-0" aria-hidden="true">
                  <motion.span
                    className="absolute left-6 -top-2 text-[#BD7892]"
                    initial={{ opacity: 0, y: 20, scale: 0.7 }}
                    animate={{ opacity: [0, 1, 0], y: -44, scale: 1.15 }}
                    transition={{ duration: 1.6, repeat: Infinity, ease: 'easeOut' }}
                  >
                    <HeartMotif className="w-6 h-6" />
                  </motion.span>
                  <motion.span
                    className="absolute right-8 -top-4 text-[#E597B4]"
                    initial={{ opacity: 0, y: 20, scale: 0.7 }}
                    animate={{ opacity: [0, 1, 0], y: -50, scale: 1.2 }}
                    transition={{ duration: 1.7, delay: 0.2, repeat: Infinity, ease: 'easeOut' }}
                  >
                    <SparkleStar className="w-6 h-6" />
                  </motion.span>
                </div>
              )}

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8">
                <Teddy
                  state="celebration"
                  size="lg"
                  interactive={false}
                  label="Happy plush teddy bear celebrating your unlocked birthday surprise"
                />

                {(unlockStage === 'envelope-closed' ||
                  unlockStage === 'envelope-open') && (
                  <motion.div
                    initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: 18, scale: 0.92 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="mt-4 sm:mt-0"
                  >
                    <Envelope
                      isOpen={unlockStage === 'envelope-open'}
                      interactive={false}
                      compact
                    />
                  </motion.div>
                )}
              </div>

              <h1 className="mt-6 text-2xl sm:text-3xl font-semibold text-[#4A3340]">
                {unlockStage === 'react'
                  ? BIRTHDAY_CONTENT.pinScreen.unlockingMessages.react
                  : BIRTHDAY_CONTENT.pinScreen.unlockingMessages.envelope}
              </h1>
              <p className="mt-2 font-hand text-2xl text-[#96506C]">
                Welcome to a Something I Made for You ♡
              </p>
            </motion.div>
          ) : (
            <motion.div
              key="pin-entry"
              initial={{ opacity: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center"
            >
              {/* Left Column: Greeting, Teddy, Invitation */}
              <div className="lg:col-span-6 flex flex-col items-center text-center">
                <h1 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold tracking-tight text-[#4A3340] leading-tight">
                  {BIRTHDAY_CONTENT.pinScreen.greeting}
                </h1>
                <p className="mt-2 text-base sm:text-lg text-[#654B58] max-w-sm">
                  {BIRTHDAY_CONTENT.pinScreen.subtitle}
                </p>

                <div className="my-3 sm:my-5 relative">
                  <Teddy
                    state="idle"
                    expression={teddyExpression}
                    size="lg"
                    label="Plush teddy bear blinking and breathing gently while waiting for Sonakshi's birthday PIN"
                  />
                </div>

                <p className="font-hand text-2xl sm:text-[1.7rem] text-[#96506C]">
                  {BIRTHDAY_CONTENT.pinScreen.prompt}
                </p>
              </div>

              {/* Right Column: Six PIN Indicators + Custom Numeric Keypad */}
              <div className="lg:col-span-6 flex flex-col items-center w-full max-w-[340px] mx-auto">
                <p className="text-sm text-[#7E6170] text-center mb-3">
                  {BIRTHDAY_CONTENT.pinScreen.hint}
                </p>

                {/* Six PIN indicators */}
                <div
                  className={`flex items-center justify-center gap-2.5 sm:gap-3 py-2 ${
                    isShaking ? 'animate-pin-shake' : ''
                  }`}
                  role="group"
                  aria-label={`PIN entry, ${enteredPin.length} of ${APP_CONFIG.PIN_LENGTH} digits entered`}
                  data-testid="pin-indicators"
                >
                  {Array.from({ length: APP_CONFIG.PIN_LENGTH }).map((_, index) => {
                    const isFilled = index < enteredPin.length;
                    const isError = isShaking || Boolean(errorMessage);
                    return (
                      <div
                        key={index}
                        data-filled={isFilled ? 'true' : 'false'}
                        className={`w-10 h-11 sm:w-11 sm:h-12 rounded-2xl border flex items-center justify-center transition-all duration-150 ${
                          isError
                            ? 'border-[#C45C78] bg-[#FFE5EC]'
                            : isFilled
                              ? 'border-[#96506C] bg-[#FFE5EC] shadow-xs'
                              : 'border-[#BD7892]/30 bg-[#FFFDF9]'
                        }`}
                      >
                        <motion.span
                          initial={false}
                          animate={{
                            scale: isFilled ? 1 : 0.4,
                            opacity: isFilled ? 1 : 0,
                          }}
                          transition={{ duration: 0.14 }}
                          className="text-[#96506C]"
                        >
                          <HeartMotif className="w-4 h-4" />
                        </motion.span>
                      </div>
                    );
                  })}
                </div>

                {/* Friendly validation feedback slot (fixed min-height prevents layout jump) */}
                <div
                  className="min-h-[28px] mt-1 mb-3 flex items-center justify-center text-center"
                  role="status"
                  aria-live="polite"
                >
                  {errorMessage ? (
                    <p
                      className="text-sm font-semibold text-[#A3415F]"
                      data-testid="pin-error-message"
                    >
                      {errorMessage}
                    </p>
                  ) : (
                    <span className="text-xs text-[#8D6F7E]">
                      {enteredPin.length} / {APP_CONFIG.PIN_LENGTH} digits
                    </span>
                  )}
                </div>

                {/* Custom Numeric Keypad (0-9 + Clear + Backspace) */}
                <div
                  className="grid grid-cols-3 gap-2.5 sm:gap-3 w-full"
                  role="group"
                  aria-label="Numeric keypad"
                >
                  {KEYPAD_ROWS.flat().map((digit) => (
                    <button
                      key={digit}
                      type="button"
                      onClick={() => handleDigitInput(digit)}
                      disabled={isShaking || isUnlocking}
                      aria-label={`Digit ${digit}`}
                      className="btn-dreamy-soft h-13 sm:h-14 min-h-[48px] rounded-2xl bg-[#FFFDF9] hover:bg-[#FFE5EC] border border-[#BD7892]/25 text-xl font-semibold text-[#4A3340] shadow-[0_3px_10px_-4px_rgba(101,75,88,0.16)] tabular-nums disabled:opacity-60"
                    >
                      {digit}
                    </button>
                  ))}

                  {/* Bottom row: Clear, 0, Backspace */}
                  <button
                    type="button"
                    onClick={handleClear}
                    disabled={enteredPin.length === 0 || isShaking || isUnlocking}
                    aria-label="Clear entered digits"
                    className="btn-dreamy-soft h-13 sm:h-14 min-h-[48px] rounded-2xl bg-[#FFF5F0] hover:bg-[#FFDCCB]/70 border border-[#BD7892]/20 text-[#654B58] flex items-center justify-center disabled:opacity-40"
                  >
                    <RotateCcw className="w-5 h-5" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDigitInput('0')}
                    disabled={isShaking || isUnlocking}
                    aria-label="Digit 0"
                    className="btn-dreamy-soft h-13 sm:h-14 min-h-[48px] rounded-2xl bg-[#FFFDF9] hover:bg-[#FFE5EC] border border-[#BD7892]/25 text-xl font-semibold text-[#4A3340] shadow-[0_3px_10px_-4px_rgba(101,75,88,0.16)] tabular-nums disabled:opacity-60"
                  >
                    0
                  </button>

                  <button
                    type="button"
                    onClick={handleBackspace}
                    disabled={enteredPin.length === 0 || isShaking || isUnlocking}
                    aria-label="Backspace"
                    className="btn-dreamy-soft h-13 sm:h-14 min-h-[48px] rounded-2xl bg-[#FFF5F0] hover:bg-[#FFE5EC] border border-[#BD7892]/20 text-[#654B58] flex items-center justify-center disabled:opacity-40"
                  >
                    <Delete className="w-5 h-5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.section>
    </main>
  );
};
