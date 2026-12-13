import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { APP_CONFIG } from './data/configuration';
import { getSceneForSlide, MOTION_LANGUAGE } from './data/atmosphereConfig';
import { clampSlideIndex, getNextSlideIndex, getPrevSlideIndex, resolveSwipeDirection } from './utils/birthdayState';
import { PinScreen } from './components/PinScreen/PinScreen';
import { SlideNavigation } from './components/SlideNavigation/SlideNavigation';
import { AmbientBackdrop, HeartMotif } from './components/Decorations/Decorations';
import { BirthdaySlide } from './slides/BirthdaySlide';
import { FriendshipSlide } from './slides/FriendshipSlide';
import { AppreciationSlide } from './slides/AppreciationSlide';
import { LetterSlide } from './slides/LetterSlide';
import { SupportSlide } from './slides/SupportSlide';
import { WishesSlide } from './slides/WishesSlide';
import { FinaleSlide } from './slides/FinaleSlide';

const CHAPTERS = [
  { title: 'Birthday Celebration', short: 'Birthday', emoji: '🎂' },
  { title: 'Appreciation Corner', short: 'Appreciation', emoji: '🌷' },
  { title: 'Letters & Wishes', short: 'Letters', emoji: '💌' },
  { title: 'Final Birthday Surprise', short: 'Finale', emoji: '🎀' },
] as const;

const STICKERS = [
  { emoji: '💗', message: 'A little extra love for your day!' },
  { emoji: '🧸', message: 'Teddy says you are the birthday star!' },
  { emoji: '🌸', message: 'Sending you a pocketful of happy things.' },
  { emoji: '✨', message: 'A tiny sprinkle of birthday magic!' },
  { emoji: '🎀', message: 'A pretty little surprise, just for you.' },
] as const;

function InteractiveStickerTray() {
  const [activeSticker, setActiveSticker] = useState<number | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const isDraggingRef = useRef(false);
  const [supportsFineHover] = useState<boolean>(() =>
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(hover: hover) and (pointer: fine)').matches
  );

  return (
    <div
      className="sticker-playground"
      aria-label="Little birthday surprises"
      data-no-swipe="true"
    >
      <span className="sticker-hint">Psst… tap or wiggle a sticker!</span>
      <div className="sticker-row">
        {STICKERS.map((sticker, index) => (
          <motion.button
            key={sticker.emoji}
            type="button"
            aria-label={`Birthday sticker ${sticker.emoji}: ${sticker.message}`}
            aria-pressed={activeSticker === index}
            drag={!prefersReducedMotion}
            dragSnapToOrigin
            dragElastic={0.35}
            dragConstraints={{ top: -18, bottom: 18, left: -24, right: 24 }}
            onDragStart={() => {
              isDraggingRef.current = true;
            }}
            onDragEnd={() => {
              setActiveSticker(index);
              window.setTimeout(() => {
                isDraggingRef.current = false;
              }, 80);
            }}
            onClick={() => {
              if (isDraggingRef.current) return;
              setActiveSticker(activeSticker === index ? null : index);
            }}
            whileHover={
              prefersReducedMotion || !supportsFineHover
                ? undefined
                : { y: -5, rotate: index % 2 ? 9 : -9, scale: 1.12 }
            }
            whileTap={prefersReducedMotion ? undefined : { scale: 0.88, rotate: 0 }}
            whileDrag={prefersReducedMotion ? undefined : { scale: 1.16, zIndex: 30 }}
            animate={
              activeSticker === index && !prefersReducedMotion
                ? { y: [0, -8, 0], rotate: [0, -10, 10, 0], scale: [1, 1.16, 1] }
                : { y: 0 }
            }
            transition={{ duration: 0.42, type: 'spring', stiffness: 300, damping: 14 }}
            className={`sticker-button ${activeSticker === index ? 'sticker-button-active' : ''}`}
          >
            {sticker.emoji}
          </motion.button>
        ))}
      </div>
      <div className="sticker-message-slot" role="status" aria-live="polite">
        <AnimatePresence mode="wait">
          {activeSticker !== null && (
            <motion.div
              key={activeSticker}
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 6, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
              transition={{ duration: 0.2 }}
              className="sticker-message"
            >
              {STICKERS[activeSticker].message} <span aria-hidden="true">💞</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function ChapterDivider({ emoji, title }: { emoji: string; title: string }) {
  return <div className="chapter-divider"><span aria-hidden="true">{emoji}</span><span>{title}</span><span aria-hidden="true">✦</span></div>;
}

function AppreciationChapter() {
  return (
    <div className="chapter-content">
      <div className="chapter-intro"><span>🌷 A little corner made just for you</span><h1>Appreciation Corner</h1><p>Some things deserve their own little spotlight.</p></div>
      <FriendshipSlide />
      <ChapterDivider emoji="🌼" title="A few things worth celebrating about you" />
      <AppreciationSlide />
    </div>
  );
}

function LettersChapter({ isLetterOpen, onToggleLetter }: { isLetterOpen: boolean; onToggleLetter: () => void }) {
  return (
    <div className="chapter-content">
      <div className="chapter-intro"><span>💌 Open when you need a little smile</span><h1>Letters & Wishes</h1><p>Little notes with a lot of good wishes tucked inside.</p></div>
      <LetterSlide isLetterOpen={isLetterOpen} onToggleLetter={onToggleLetter} />
      <ChapterDivider emoji="🫶" title="A reminder that you are not alone" />
      <SupportSlide />
      <ChapterDivider emoji="☁️" title="A few wishes for your year ahead" />
      <WishesSlide />
    </div>
  );
}

function shouldAutoStart(): boolean {
  if (typeof window === 'undefined') return false;
  return new URLSearchParams(window.location.search).get('autostart') === '1';
}

export default function App() {
  const prefersReducedMotion = useReducedMotion();
  const [isUnlocked, setIsUnlocked] = useState<boolean>(() => shouldAutoStart());
  const [currentSlide, setCurrentSlide] = useState<number>(0);
  const [slideDirection, setSlideDirection] = useState<number>(1);
  const [isLetterOpen, setIsLetterOpen] = useState<boolean>(false);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const chapterCardRef = useRef<HTMLElement | null>(null);

  const goToSlide = useCallback((targetIndex: number) => {
    const clamped = clampSlideIndex(targetIndex, APP_CONFIG.TOTAL_SLIDES);
    if (clamped === currentSlide) return;
    setSlideDirection(clamped > currentSlide ? 1 : -1);
    setCurrentSlide(clamped);
  }, [currentSlide]);

  const handleNext = useCallback(() => {
    const next = getNextSlideIndex(currentSlide, APP_CONFIG.TOTAL_SLIDES);
    if (next !== currentSlide) { setSlideDirection(1); setCurrentSlide(next); }
  }, [currentSlide]);

  const handlePrev = useCallback(() => {
    const prev = getPrevSlideIndex(currentSlide, APP_CONFIG.TOTAL_SLIDES);
    if (prev !== currentSlide) { setSlideDirection(-1); setCurrentSlide(prev); }
  }, [currentSlide]);

  const handleUnlockComplete = useCallback(() => {
    setCurrentSlide(0); setSlideDirection(1); setIsLetterOpen(false); setIsUnlocked(true);
  }, []);

  const handleReplay = useCallback(() => {
    setIsUnlocked(false); setCurrentSlide(0); setSlideDirection(1); setIsLetterOpen(false);
  }, []);

  const handleToggleLetter = useCallback(() => setIsLetterOpen((prev) => !prev), []);

  // Reset scroll position to top whenever switching chapters (both card and mobile window)
  useEffect(() => {
    if (chapterCardRef.current) {
      chapterCardRef.current.scrollTop = 0;
    }
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [currentSlide]);

  useEffect(() => {
    if (!isUnlocked) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.altKey || event.ctrlKey || event.metaKey) return;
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
      if (event.key === 'ArrowRight') { event.preventDefault(); handleNext(); }
      else if (event.key === 'ArrowLeft') { event.preventDefault(); handlePrev(); }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleNext, handlePrev, isUnlocked]);

  const handleTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    if (event.touches.length > 1) {
      touchStartRef.current = null;
      return;
    }
    const target = event.target as HTMLElement | null;
    if (target?.closest('button, a, input, textarea, [role="button"], [data-no-swipe="true"]')) {
      touchStartRef.current = null;
      return;
    }
    const touch = event.touches[0];
    if (touch) touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };
  const handleTouchEnd = (event: React.TouchEvent<HTMLDivElement>) => {
    const start = touchStartRef.current; const touch = event.changedTouches[0]; touchStartRef.current = null;
    if (!start || !touch) return;
    const swipe = resolveSwipeDirection(touch.clientX - start.x, touch.clientY - start.y, APP_CONFIG.SWIPE_THRESHOLD_PX);
    if (swipe === 'next') handleNext(); else if (swipe === 'prev') handlePrev();
  };

  const renderActiveChapter = () => {
    switch (currentSlide) {
      case 0: return <BirthdaySlide />;
      case 1: return <AppreciationChapter />;
      case 2: return <LettersChapter isLetterOpen={isLetterOpen} onToggleLetter={handleToggleLetter} />;
      case 3: return <FinaleSlide onReplay={handleReplay} />;
      default: return <BirthdaySlide />;
    }
  };

  if (!isUnlocked) return <PinScreen onUnlockComplete={handleUnlockComplete} />;
  const activeScene = getSceneForSlide(currentSlide === 3 ? 7 : currentSlide === 2 ? 4 : currentSlide === 1 ? 3 : 1);
  const activeChapter = CHAPTERS[currentSlide];

  return (
    <div className="safe-app-shell relative min-h-[100dvh] w-full bg-world-dream flex flex-col justify-between overflow-x-clip" onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd}>
      <AmbientBackdrop scene={activeScene} />
      <header className="relative z-10 w-full max-w-5xl mx-auto flex items-center justify-between gap-2 sm:gap-3 pb-2 sm:pb-3">
        <span className="font-serif text-[15px] sm:text-lg font-semibold text-[#4A3340] truncate">{APP_CONFIG.APP_TITLE}</span>
        <span className="chapter-header-label hidden sm:inline-flex shrink-0"><span>{activeChapter.emoji}</span><span>{activeChapter.title}</span></span>
        <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#7E6170] whitespace-nowrap shrink-0"><span>For {APP_CONFIG.RECIPIENT_NAME}</span><HeartMotif className="w-3.5 h-3.5 text-[#BD7892]" /></span>
      </header>

      <p className="sr-only" role="status" aria-live="polite">
        Chapter {currentSlide + 1} of {APP_CONFIG.TOTAL_SLIDES}: {activeChapter.title}
      </p>

      <main className="relative z-10 flex-1 w-full max-w-5xl mx-auto flex flex-col items-center justify-start lg:justify-center">
        <InteractiveStickerTray />
        <section ref={chapterCardRef} aria-label={`Chapter ${currentSlide + 1} of 4: ${activeChapter.title}`} className="chapter-scroll-surface relative w-full paper-card rounded-[1.5rem] sm:rounded-[2rem] px-4 py-5 sm:px-8 sm:py-8 lg:px-10 lg:py-9 min-h-0 lg:min-h-[500px] lg:max-h-[min(72dvh,900px)] lg:overflow-y-auto overflow-x-clip" data-testid={`chapter-${currentSlide + 1}`}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={currentSlide} initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12, x: slideDirection > 0 ? 14 : -14, scale: 0.99 }} animate={{ opacity: 1, y: 0, x: 0, scale: 1 }} exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6, scale: 0.99, transition: { duration: MOTION_LANGUAGE.SLIDE_EXIT_DURATION, ease: MOTION_LANGUAGE.EASE_DREAMY } }} transition={{ duration: prefersReducedMotion ? 0.08 : MOTION_LANGUAGE.SLIDE_ENTER_DURATION, ease: MOTION_LANGUAGE.EASE_DREAMY }} className="w-full">
              {renderActiveChapter()}
            </motion.div>
          </AnimatePresence>
        </section>
      </main>

      <div className="mobile-nav-dock sticky bottom-0 z-30 mt-3 w-full max-w-5xl mx-auto rounded-t-2xl sm:rounded-none pt-2 px-2 bg-[#FFF9F2]/94 backdrop-blur-md border-t border-x border-[#BD7892]/18 shadow-[0_-10px_24px_-18px_rgba(101,75,88,0.28)] sm:static sm:mt-0 sm:pt-0 sm:px-0 sm:bg-transparent sm:backdrop-blur-none sm:border-0 sm:shadow-none">
        <SlideNavigation currentSlide={currentSlide} totalSlides={APP_CONFIG.TOTAL_SLIDES} slideTitles={CHAPTERS.map((chapter) => `${chapter.emoji} ${chapter.short}`)} onPrev={handlePrev} onNext={handleNext} onSelectSlide={goToSlide} />
      </div>
    </div>
  );
}
