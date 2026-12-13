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
  return (
    <div className="sticker-playground" aria-label="Little birthday surprises">
      <span className="sticker-hint">Psst… tap a sticker!</span>
      <div className="sticker-row">
        {STICKERS.map((sticker, index) => (
          <motion.button
            key={sticker.emoji}
            type="button"
            aria-label={`Birthday sticker ${sticker.emoji}: ${sticker.message}`}
            aria-pressed={activeSticker === index}
            onClick={() => setActiveSticker(activeSticker === index ? null : index)}
            whileHover={prefersReducedMotion ? undefined : { y: -5, rotate: index % 2 ? 9 : -9, scale: 1.12 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.86, rotate: 0 }}
            animate={activeSticker === index && !prefersReducedMotion ? { y: [0, -9, 0], rotate: [0, -12, 12, 0], scale: [1, 1.2, 1] } : { y: 0 }}
            transition={{ duration: 0.42, type: 'spring', stiffness: 300, damping: 13 }}
            className={`sticker-button ${activeSticker === index ? 'sticker-button-active' : ''}`}
          >{sticker.emoji}</motion.button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        {activeSticker !== null && (
          <motion.div key={activeSticker} initial={{ opacity: 0, y: 7, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -5 }} className="sticker-message" role="status">
            {STICKERS[activeSticker].message} <span aria-hidden="true">💞</span>
          </motion.div>
        )}
      </AnimatePresence>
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

  useEffect(() => {
    if (!isUnlocked) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      if (event.key === 'ArrowRight') { event.preventDefault(); handleNext(); }
      else if (event.key === 'ArrowLeft') { event.preventDefault(); handlePrev(); }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleNext, handlePrev, isUnlocked]);

  const handleTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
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
    <div className="relative min-h-[100dvh] w-full bg-world-dream flex flex-col justify-between px-4 py-4 sm:px-6 sm:py-6 overflow-x-hidden" onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd}>
      <AmbientBackdrop scene={activeScene} />
      <header className="relative z-10 w-full max-w-5xl mx-auto flex items-center justify-between gap-3 pb-2 sm:pb-3">
        <span className="font-serif text-base sm:text-lg font-semibold text-[#4A3340] whitespace-nowrap">{APP_CONFIG.APP_TITLE}</span>
        <span className="chapter-header-label"><span>{activeChapter.emoji}</span><span>{activeChapter.title}</span></span>
        <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#7E6170] whitespace-nowrap"><span>For {APP_CONFIG.RECIPIENT_NAME}</span><HeartMotif className="w-3.5 h-3.5 text-[#BD7892]" /></span>
      </header>

      <main className="relative z-10 flex-1 w-full max-w-5xl mx-auto flex flex-col items-center justify-center" aria-live="polite">
        <InteractiveStickerTray />
        <section aria-label={`Chapter ${currentSlide + 1} of 4: ${activeChapter.title}`} className="relative w-full paper-card rounded-[2rem] px-5 py-6 sm:px-8 sm:py-8 lg:px-10 lg:py-9 min-h-[440px] sm:min-h-[500px] max-h-[min(72dvh,900px)] overflow-y-auto overflow-x-hidden" data-testid={`chapter-${currentSlide + 1}`}>
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.div key={currentSlide} initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 15, x: slideDirection > 0 ? 18 : -18, scale: 0.985 }} animate={{ opacity: 1, y: 0, x: 0, scale: 1 }} exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.99, transition: { duration: MOTION_LANGUAGE.SLIDE_EXIT_DURATION, ease: MOTION_LANGUAGE.EASE_DREAMY } }} transition={{ duration: prefersReducedMotion ? 0.08 : MOTION_LANGUAGE.SLIDE_ENTER_DURATION, ease: MOTION_LANGUAGE.EASE_DREAMY }} className="w-full">
              {renderActiveChapter()}
            </motion.div>
          </AnimatePresence>
        </section>
      </main>

      <div className="relative z-10 w-full"><SlideNavigation currentSlide={currentSlide} totalSlides={APP_CONFIG.TOTAL_SLIDES} slideTitles={CHAPTERS.map((chapter) => `${chapter.emoji} ${chapter.short}`)} onPrev={handlePrev} onNext={handleNext} onSelectSlide={goToSlide} /></div>
    </div>
  );
}
