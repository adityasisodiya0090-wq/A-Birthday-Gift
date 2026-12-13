import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { Delete, RotateCcw } from 'lucide-react';
import { APP_CONFIG } from '../../data/configuration';
import { BIRTHDAY_CONTENT } from '../../data/birthdayContent';
import {
  applyPinPaste,
  countEnteredPinDigits,
  createEmptyPinSlots,
  isPinComplete,
  pinSlotsToString,
  removePinSlotDigit,
  sanitizePinDigits,
  setPinSlotDigit,
  validatePin,
} from '../../utils/birthdayState';
import { resolveSiteImage } from '../../data/siteImages';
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

function readSavedPinImage(): string | null {
  return resolveSiteImage('pin');
}

function isFinePointerDevice(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return true;
  }
  return window.matchMedia('(pointer: fine)').matches;
}

export const PinScreen: React.FC<PinScreenProps> = ({ onUnlockComplete }) => {
  const prefersReducedMotion = useReducedMotion();
  const [pinSlots, setPinSlots] = useState<string[]>(() =>
    createEmptyPinSlots(APP_CONFIG.PIN_LENGTH)
  );
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [isShaking, setIsShaking] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [unlockStage, setUnlockStage] = useState<UnlockStage>('idle');
  const [savedImageSrc] = useState<string | null>(() => readSavedPinImage());
  const [hasImageLoadError, setHasImageLoadError] = useState(false);

  const isLockedRef = useRef(false);
  const timersRef = useRef<number[]>([]);
  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);
  const pinGroupRef = useRef<HTMLDivElement | null>(null);
  const pinSlotsRef = useRef<string[]>(pinSlots);
  const activeIndexRef = useRef<number>(activeIndex);

  const ensurePinVisibleForKeyboard = useCallback(() => {
    if (typeof window === 'undefined' || isFinePointerDevice()) return;
    window.setTimeout(() => {
      pinGroupRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      });
    }, 120);
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.visualViewport || isFinePointerDevice()) {
      return;
    }
    const vv = window.visualViewport;
    const handleViewportResize = () => {
      const activeEl = document.activeElement;
      if (activeEl && inputRefs.current.includes(activeEl as HTMLInputElement)) {
        pinGroupRef.current?.scrollIntoView({
          behavior: 'smooth',
          block: 'center',
        });
      }
    };
    vv.addEventListener('resize', handleViewportResize);
    return () => vv.removeEventListener('resize', handleViewportResize);
  }, []);

  useEffect(() => {
    pinSlotsRef.current = pinSlots;
  }, [pinSlots]);

  useEffect(() => {
    activeIndexRef.current = activeIndex;
  }, [activeIndex]);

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

  const focusSlot = useCallback((targetIndex: number, shouldFocusInput: boolean) => {
    const clamped = Math.max(0, Math.min(targetIndex, APP_CONFIG.PIN_LENGTH - 1));
    activeIndexRef.current = clamped;
    setActiveIndex(clamped);
    if (shouldFocusInput) {
      inputRefs.current[clamped]?.focus({ preventScroll: true });
    }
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

  const verifyCompletePin = useCallback(
    (slots: readonly string[], shouldRefocusOnReset: boolean) => {
      // Strictly allow submission only when all 4 numeric digits are entered
      if (!isPinComplete(slots, APP_CONFIG.PIN_LENGTH)) {
        return;
      }

      const candidate = pinSlotsToString(slots);
      const result = validatePin(
        candidate,
        APP_CONFIG.BIRTHDAY_PIN,
        APP_CONFIG.PIN_LENGTH
      );

      if (result === 'valid') {
        triggerUnlockSequence();
      } else if (result === 'invalid') {
        setIsShaking(true);
        setErrorMessage(BIRTHDAY_CONTENT.pinScreen.wrongPinMessage);
        scheduleTimer(() => {
          const empty = createEmptyPinSlots(APP_CONFIG.PIN_LENGTH);
          pinSlotsRef.current = empty;
          setIsShaking(false);
          setPinSlots(empty);
          focusSlot(0, shouldRefocusOnReset);
        }, APP_CONFIG.PIN_ERROR_RESET_MS);
      }
    },
    [focusSlot, scheduleTimer, triggerUnlockSequence]
  );

  const commitSlotDigit = useCallback(
    (index: number, rawDigit: string, shouldFocusInput: boolean) => {
      if (isLockedRef.current || isShaking || unlockStage !== 'idle') {
        return;
      }

      const { slots: nextSlots, nextFocusIndex, changed } = setPinSlotDigit(
        pinSlotsRef.current,
        index,
        rawDigit
      );
      if (!changed) {
        return;
      }

      pinSlotsRef.current = nextSlots;
      setPinSlots(nextSlots);
      if (errorMessage) {
        setErrorMessage(null);
      }

      if (isPinComplete(nextSlots, APP_CONFIG.PIN_LENGTH)) {
        focusSlot(index, shouldFocusInput);
        verifyCompletePin(nextSlots, shouldFocusInput);
      } else {
        // Auto-focus the next input position after entering a digit
        const nextEmptyAfter = nextSlots.findIndex(
          (digit, pos) => pos > index && digit === ''
        );
        const targetFocus =
          nextEmptyAfter !== -1 ? nextEmptyAfter : nextFocusIndex;
        focusSlot(targetFocus, shouldFocusInput);
      }
    },
    [errorMessage, focusSlot, isShaking, unlockStage, verifyCompletePin]
  );

  const handleSlotBackspace = useCallback(
    (index: number, shouldFocusInput: boolean) => {
      if (isLockedRef.current || isShaking || unlockStage !== 'idle') {
        return;
      }

      const { slots: nextSlots, nextFocusIndex, changed } = removePinSlotDigit(
        pinSlotsRef.current,
        index
      );
      if (changed) {
        pinSlotsRef.current = nextSlots;
        setPinSlots(nextSlots);
      }
      if (errorMessage) {
        setErrorMessage(null);
      }
      focusSlot(nextFocusIndex, shouldFocusInput);
    },
    [errorMessage, focusSlot, isShaking, unlockStage]
  );

  const handleSlotClearSingle = useCallback(
    (index: number, shouldFocusInput: boolean) => {
      if (isLockedRef.current || isShaking || unlockStage !== 'idle') {
        return;
      }
      const { slots: nextSlots, changed } = setPinSlotDigit(
        pinSlotsRef.current,
        index,
        ''
      );
      if (changed) {
        pinSlotsRef.current = nextSlots;
        setPinSlots(nextSlots);
      }
      if (errorMessage) {
        setErrorMessage(null);
      }
      focusSlot(index, shouldFocusInput);
    },
    [errorMessage, focusSlot, isShaking, unlockStage]
  );

  const handleSlotPaste = useCallback(
    (index: number, rawText: string, shouldFocusInput: boolean) => {
      if (isLockedRef.current || isShaking || unlockStage !== 'idle') {
        return;
      }

      const { slots: nextSlots, nextFocusIndex, changed } = applyPinPaste(
        pinSlotsRef.current,
        index,
        rawText
      );
      if (!changed) {
        return;
      }

      pinSlotsRef.current = nextSlots;
      setPinSlots(nextSlots);
      if (errorMessage) {
        setErrorMessage(null);
      }

      if (isPinComplete(nextSlots, APP_CONFIG.PIN_LENGTH)) {
        focusSlot(APP_CONFIG.PIN_LENGTH - 1, shouldFocusInput);
        verifyCompletePin(nextSlots, shouldFocusInput);
      } else {
        focusSlot(nextFocusIndex, shouldFocusInput);
      }
    },
    [errorMessage, focusSlot, isShaking, unlockStage, verifyCompletePin]
  );

  const handleKeypadDigit = useCallback(
    (digit: string) => {
      if (isLockedRef.current || isShaking || unlockStage !== 'idle') {
        return;
      }

      const currentSlots = pinSlotsRef.current;
      const currentActive = activeIndexRef.current;
      const targetIndex =
        currentSlots[currentActive] === ''
          ? currentActive
          : (() => {
              const firstEmpty = currentSlots.findIndex((item) => item === '');
              return firstEmpty !== -1 ? firstEmpty : currentActive;
            })();

      commitSlotDigit(targetIndex, digit, isFinePointerDevice());
    },
    [commitSlotDigit, isShaking, unlockStage]
  );

  const handleKeypadBackspace = useCallback(() => {
    if (isLockedRef.current || isShaking || unlockStage !== 'idle') {
      return;
    }

    const currentSlots = pinSlotsRef.current;
    const currentActive = activeIndexRef.current;
    const shouldFocus = isFinePointerDevice();

    if (currentSlots[currentActive] !== '') {
      handleSlotBackspace(currentActive, shouldFocus);
      return;
    }

    // If active slot is empty, delete the nearest filled slot before it (or last filled slot)
    let targetIndex = currentActive;
    if (currentActive > 0 && currentSlots[currentActive - 1] !== '') {
      targetIndex = currentActive;
    } else {
      for (let i = APP_CONFIG.PIN_LENGTH - 1; i >= 0; i--) {
        if (currentSlots[i] !== '') {
          targetIndex = i;
          break;
        }
      }
    }
    handleSlotBackspace(targetIndex, shouldFocus);
  }, [handleSlotBackspace, isShaking, unlockStage]);

  const handleClear = useCallback(
    (shouldFocusInput = isFinePointerDevice()) => {
      if (isLockedRef.current || isShaking || unlockStage !== 'idle') {
        return;
      }
      const empty = createEmptyPinSlots(APP_CONFIG.PIN_LENGTH);
      pinSlotsRef.current = empty;
      setPinSlots(empty);
      setErrorMessage(null);
      focusSlot(0, shouldFocusInput);
    },
    [focusSlot, isShaking, unlockStage]
  );

  const handleFormSubmit = useCallback(
    (event: React.FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      if (isLockedRef.current || isShaking || unlockStage !== 'idle') {
        return;
      }
      verifyCompletePin(pinSlotsRef.current, isFinePointerDevice());
    },
    [isShaking, unlockStage, verifyCompletePin]
  );

  const handleInputKeyDown = useCallback(
    (index: number, event: React.KeyboardEvent<HTMLInputElement>) => {
      if (isLockedRef.current || isShaking || unlockStage !== 'idle') {
        event.preventDefault();
        return;
      }

      if (event.ctrlKey || event.metaKey || event.altKey) {
        return;
      }

      if (/^\d$/.test(event.key)) {
        event.preventDefault();
        commitSlotDigit(index, event.key, true);
      } else if (event.key === 'Backspace') {
        event.preventDefault();
        handleSlotBackspace(index, true);
      } else if (event.key === 'Delete') {
        event.preventDefault();
        handleSlotClearSingle(index, true);
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        focusSlot(index - 1, true);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        focusSlot(index + 1, true);
      } else if (event.key === 'Escape') {
        event.preventDefault();
        handleClear(true);
      } else if (event.key === 'Enter') {
        event.preventDefault();
        verifyCompletePin(pinSlotsRef.current, true);
      } else if (event.key.length === 1) {
        // Strictly block non-numeric characters
        event.preventDefault();
      }
    },
    [
      commitSlotDigit,
      focusSlot,
      handleClear,
      handleSlotBackspace,
      handleSlotClearSingle,
      isShaking,
      unlockStage,
      verifyCompletePin,
    ]
  );

  const handleInputChange = useCallback(
    (index: number, event: React.ChangeEvent<HTMLInputElement>) => {
      if (isLockedRef.current || isShaking || unlockStage !== 'idle') {
        return;
      }

      const rawValue = event.target.value;
      if (rawValue === '') {
        handleSlotClearSingle(index, true);
        return;
      }

      const digitsOnly = sanitizePinDigits(rawValue);
      if (digitsOnly.length === 0) {
        return;
      }

      if (digitsOnly.length >= APP_CONFIG.PIN_LENGTH) {
        handleSlotPaste(0, digitsOnly, true);
        return;
      }

      if (digitsOnly.length > 1) {
        const previousDigit = pinSlotsRef.current[index];
        const nextChar =
          digitsOnly[0] === previousDigit ? digitsOnly[1] : digitsOnly.slice(-1);
        commitSlotDigit(index, nextChar, true);
        return;
      }

      commitSlotDigit(index, digitsOnly, true);
    },
    [
      commitSlotDigit,
      handleSlotClearSingle,
      handleSlotPaste,
      isShaking,
      unlockStage,
    ]
  );

  // Allow desktop keyboard typing (0-9, Backspace, Escape) seamlessly when focus is outside the PIN inputs
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (isLockedRef.current || unlockStage !== 'idle') {
        return;
      }
      if (event.ctrlKey || event.metaKey || event.altKey) {
        return;
      }
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }

      if (/^\d$/.test(event.key)) {
        event.preventDefault();
        const currentSlots = pinSlotsRef.current;
        const currentActive = activeIndexRef.current;
        const targetIndex =
          currentSlots[currentActive] === ''
            ? currentActive
            : (() => {
                const firstEmpty = currentSlots.findIndex((item) => item === '');
                return firstEmpty !== -1 ? firstEmpty : currentActive;
              })();
        commitSlotDigit(targetIndex, event.key, true);
      } else if (event.key === 'Backspace') {
        event.preventDefault();
        handleSlotBackspace(activeIndexRef.current, true);
      } else if (event.key === 'Escape') {
        event.preventDefault();
        handleClear(true);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [commitSlotDigit, handleClear, handleSlotBackspace, unlockStage]);

  const enteredCount = countEnteredPinDigits(pinSlots);
  const isUnlocking = unlockStage !== 'idle';
  const teddyExpression =
    isShaking || errorMessage
      ? 'oops'
      : enteredCount > 0
        ? 'smiling'
        : 'calm';

  return (
    <main
      className="safe-pin-shell relative min-h-[100dvh] w-full bg-pin-dream flex flex-col items-center justify-center overflow-x-clip"
      aria-label="Birthday PIN screen"
    >
      <AmbientBackdrop scene="pin" />

      <motion.section
        initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 my-auto w-full max-w-4xl paper-card rounded-[1.75rem] sm:rounded-[2rem] p-4 sm:p-8 lg:p-10"
      >
        {/* Top subtle bow flourish */}
        <div className="flex justify-center mb-2 sm:mb-4" aria-hidden="true">
          <RibbonBow className="w-10 h-6 sm:w-11 sm:h-7 opacity-90" />
        </div>

        <AnimatePresence mode="wait">
          {isUnlocking ? (
            <motion.div
              key="unlock-celebration"
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="py-6 sm:py-10 flex flex-col items-center justify-center text-center min-h-[340px] sm:min-h-[420px]"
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

              <h1 className="mt-5 sm:mt-6 text-2xl sm:text-3xl font-semibold text-[#4A3340]">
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
              className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 lg:gap-10 items-center"
            >
              {/* Left Column: Greeting, Teddy/Photo, Invitation */}
              <div className="lg:col-span-6 flex flex-col items-center text-center">
                <h1 className="text-[1.75rem] sm:text-4xl lg:text-[2.65rem] font-semibold tracking-tight text-[#4A3340] leading-tight">
                  {BIRTHDAY_CONTENT.pinScreen.greeting}
                </h1>
                <p className="mt-1.5 sm:mt-2 text-[15px] sm:text-lg text-[#654B58] max-w-sm">
                  {BIRTHDAY_CONTENT.pinScreen.subtitle}
                </p>

                <div className="my-2.5 sm:my-5 relative inline-flex flex-col items-center">
                  {savedImageSrc && !hasImageLoadError ? (
                    <div className="relative w-32 h-32 sm:w-52 sm:h-52 rounded-[1.5rem] sm:rounded-[1.75rem] p-1.5 sm:p-2 bg-gradient-to-br from-[#FFFDFB] via-[#FFF8F2] to-[#FFE5EC]/70 border border-[#BD7892]/30 shadow-[0_18px_36px_-18px_rgba(101,75,88,0.28)] overflow-hidden">
                      <img
                        src={savedImageSrc}
                        alt="Birthday lock screen keepsake image"
                        onError={() => setHasImageLoadError(true)}
                        decoding="async"
                        className="w-full h-full object-cover object-[50%_22%] rounded-[1.15rem] sm:rounded-[1.25rem] block select-none"
                        data-testid="pin-custom-image"
                      />
                    </div>
                  ) : (
                    <Teddy
                      state="idle"
                      expression={teddyExpression}
                      size="lg"
                      className="w-32 h-32 sm:w-52 sm:h-52"
                      label="Plush teddy bear blinking and breathing gently while waiting for Sonakshi's birthday PIN"
                    />
                  )}
                </div>

                <p className="font-hand text-[1.4rem] sm:text-[1.7rem] text-[#96506C]">
                  {BIRTHDAY_CONTENT.pinScreen.prompt}
                </p>
              </div>

              {/* Right Column: Four Interactive PIN Inputs + Custom Numeric Keypad */}
              <form
                onSubmit={handleFormSubmit}
                noValidate
                className="lg:col-span-6 flex flex-col items-center w-full max-w-[332px] sm:max-w-[340px] mx-auto"
              >
                <p className="text-[13.5px] sm:text-sm text-[#7E6170] text-center mb-2.5 sm:mb-3">
                  {BIRTHDAY_CONTENT.pinScreen.hint}
                </p>

                {/* Four interactive PIN input positions */}
                <div
                  ref={pinGroupRef}
                  className={`flex items-center justify-center gap-3 sm:gap-3.5 py-1.5 sm:py-2 ${
                    isShaking ? 'animate-pin-shake' : ''
                  }`}
                  role="group"
                  aria-label={`PIN entry, ${enteredCount} of ${APP_CONFIG.PIN_LENGTH} digits entered`}
                  data-testid="pin-indicators"
                >
                  {pinSlots.map((digit, index) => {
                    const isFilled = digit !== '';
                    const isError = isShaking || Boolean(errorMessage);
                    const isActive = activeIndex === index && !isError;

                    return (
                      <div
                        key={index}
                        data-filled={isFilled ? 'true' : 'false'}
                        className={`relative w-14 h-14 sm:w-14 sm:h-15 rounded-2xl border flex items-center justify-center transition-all duration-150 focus-within:border-[#96506C] focus-within:ring-2 focus-within:ring-[#F8C8D8]/80 ${
                          isError
                            ? 'border-[#C45C78] bg-[#FFE5EC]'
                            : isFilled
                              ? 'border-[#96506C] bg-[#FFE5EC] shadow-xs'
                              : isActive
                                ? 'border-[#96506C]/70 bg-[#FFFDF9] ring-2 ring-[#F8C8D8]/60'
                                : 'border-[#BD7892]/30 bg-[#FFFDF9]'
                        }`}
                      >
                        <input
                          ref={(node) => {
                            inputRefs.current[index] = node;
                          }}
                          type="text"
                          inputMode="numeric"
                          pattern="[0-9]*"
                          autoComplete={index === 0 ? 'one-time-code' : 'off'}
                          enterKeyHint={
                            index === APP_CONFIG.PIN_LENGTH - 1 ? 'done' : 'next'
                          }
                          value={digit}
                          disabled={isShaking || isUnlocking}
                          aria-label={`PIN digit ${index + 1} of ${APP_CONFIG.PIN_LENGTH}`}
                          data-testid={`pin-input-${index}`}
                          onFocus={() => {
                            activeIndexRef.current = index;
                            setActiveIndex(index);
                            ensurePinVisibleForKeyboard();
                          }}
                          onClick={() => {
                            activeIndexRef.current = index;
                            setActiveIndex(index);
                          }}
                          onKeyDown={(event) => handleInputKeyDown(index, event)}
                          onChange={(event) => handleInputChange(index, event)}
                          onPaste={(event) => {
                            event.preventDefault();
                            handleSlotPaste(
                              index,
                              event.clipboardData.getData('text'),
                              true
                            );
                          }}
                          className="absolute inset-0 w-full h-full rounded-2xl bg-transparent text-base text-transparent caret-transparent text-center cursor-pointer focus-visible:outline-none disabled:cursor-not-allowed"
                        />

                        {isFilled ? (
                          <motion.span
                            initial={false}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ duration: 0.14 }}
                            className="pointer-events-none text-[#96506C]"
                            aria-hidden="true"
                          >
                            <HeartMotif className="w-5 h-5" />
                          </motion.span>
                        ) : (
                          <span
                            aria-hidden="true"
                            className={`pointer-events-none w-2 h-2 rounded-full transition-opacity duration-150 ${
                              isActive
                                ? 'bg-[#BD7892]/55 opacity-100'
                                : 'bg-[#BD7892]/20 opacity-60'
                            }`}
                          />
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Friendly validation feedback slot (fixed min-height prevents layout jump) */}
                <div
                  className="min-h-[26px] mt-1 mb-2.5 sm:mb-3 flex items-center justify-center text-center"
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
                    <span className="text-xs font-medium text-[#8D6F7E]">
                      {enteredCount} / {APP_CONFIG.PIN_LENGTH} digits
                    </span>
                  )}
                </div>

                {/* Custom Numeric Keypad (0-9 + Clear + Backspace) */}
                <div
                  className="grid grid-cols-3 gap-2 sm:gap-3 w-full"
                  role="group"
                  aria-label="Numeric keypad"
                >
                  {KEYPAD_ROWS.flat().map((digit) => (
                    <button
                      key={digit}
                      type="button"
                      onClick={() => handleKeypadDigit(digit)}
                      disabled={isShaking || isUnlocking}
                      aria-label={`Digit ${digit}`}
                      className="btn-dreamy-soft h-12 sm:h-14 min-h-[48px] rounded-2xl bg-[#FFFDF9] hover:bg-[#FFE5EC] border border-[#BD7892]/25 text-xl font-semibold text-[#4A3340] shadow-[0_3px_10px_-4px_rgba(101,75,88,0.16)] tabular-nums select-none disabled:opacity-60"
                    >
                      {digit}
                    </button>
                  ))}

                  {/* Bottom row: Clear, 0, Backspace */}
                  <button
                    type="button"
                    onClick={() => handleClear()}
                    disabled={enteredCount === 0 || isShaking || isUnlocking}
                    aria-label="Clear entered digits"
                    className="btn-dreamy-soft h-12 sm:h-14 min-h-[48px] rounded-2xl bg-[#FFF5F0] hover:bg-[#FFDCCB]/70 border border-[#BD7892]/20 text-[#654B58] flex items-center justify-center select-none disabled:opacity-40"
                  >
                    <RotateCcw className="w-5 h-5" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => handleKeypadDigit('0')}
                    disabled={isShaking || isUnlocking}
                    aria-label="Digit 0"
                    className="btn-dreamy-soft h-12 sm:h-14 min-h-[48px] rounded-2xl bg-[#FFFDF9] hover:bg-[#FFE5EC] border border-[#BD7892]/25 text-xl font-semibold text-[#4A3340] shadow-[0_3px_10px_-4px_rgba(101,75,88,0.16)] tabular-nums select-none disabled:opacity-60"
                  >
                    0
                  </button>

                  <button
                    type="button"
                    onClick={handleKeypadBackspace}
                    disabled={enteredCount === 0 || isShaking || isUnlocking}
                    aria-label="Backspace"
                    className="btn-dreamy-soft h-12 sm:h-14 min-h-[48px] rounded-2xl bg-[#FFF5F0] hover:bg-[#FFE5EC] border border-[#BD7892]/20 text-[#654B58] flex items-center justify-center select-none disabled:opacity-40"
                  >
                    <Delete className="w-5 h-5" aria-hidden="true" />
                  </button>
                </div>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.section>
    </main>
  );
};
