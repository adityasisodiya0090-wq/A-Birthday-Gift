import React, { useState, useEffect, useLayoutEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Camera } from 'lucide-react';
import {
  PERSONAL_PHOTO_CONFIG,
  type PersonalPhotoConfig,
} from '../../data/personalPhotoConfig';
import { MOTION_LANGUAGE } from '../../data/atmosphereConfig';
import {
  formatObjectPosition,
  resolveFrameAspectRatio,
  resolvePhotoSource,
  shouldDisplayPhoto,
} from './photoFrameUtils';
import {
  FlowerMotif,
  HeartMotif,
  RibbonBow,
  SparkleStar,
} from '../Decorations/Decorations';

import {
  BUNDLED_SITE_IMAGES,
  readStoredSiteImage,
  resolveSiteImage,
} from '../../data/siteImages';

const useIsomorphicLayoutEffect =
  typeof window !== 'undefined' ? useLayoutEffect : useEffect;

interface PreloadedPhotoEntry {
  displaySrc: string;
  dims: { width: number; height: number } | null;
  ready: boolean;
}

const photoCache = new Map<string, PreloadedPhotoEntry>();
const preloadPromises = new Map<string, Promise<PreloadedPhotoEntry | null>>();

function readSavedPhoto(): string | null {
  return resolvePhotoSource(readStoredSiteImage('finale'));
}

function decodeImageSrc(
  displaySrc: string
): Promise<{ width: number; height: number } | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.decoding = 'async';
    img.referrerPolicy = 'no-referrer';

    const finish = () => {
      if (img.naturalWidth > 0 && img.naturalHeight > 0) {
        resolve({ width: img.naturalWidth, height: img.naturalHeight });
      } else {
        resolve(null);
      }
    };

    img.onload = () => {
      if (typeof img.decode === 'function') {
        img.decode().then(finish, finish);
      } else {
        finish();
      }
    };
    img.onerror = () => resolve(null);
    img.src = displaySrc;
  });
}

function warmPhotoSource(rawSrc: string): Promise<PreloadedPhotoEntry | null> {
  if (typeof window === 'undefined') return Promise.resolve(null);

  const existing = photoCache.get(rawSrc);
  if (existing?.ready) {
    return Promise.resolve(existing);
  }

  const inflight = preloadPromises.get(rawSrc);
  if (inflight) {
    return inflight;
  }

  const promise = (async (): Promise<PreloadedPhotoEntry | null> => {
    let displaySrc = rawSrc;

    // Convert large base64 data URIs into a fast native binary Blob URL in memory
    // without touching or altering the saved localStorage copy.
    if (
      rawSrc.startsWith('data:') &&
      typeof fetch === 'function' &&
      typeof URL !== 'undefined' &&
      typeof URL.createObjectURL === 'function'
    ) {
      try {
        const response = await fetch(rawSrc);
        const blob = await response.blob();
        displaySrc = URL.createObjectURL(blob);
      } catch {
        displaySrc = rawSrc;
      }
    }

    const dims = await decodeImageSrc(displaySrc);
    if (!dims) {
      return null;
    }

    const entry: PreloadedPhotoEntry = {
      displaySrc,
      dims,
      ready: true,
    };
    photoCache.set(rawSrc, entry);
    return entry;
  })();

  preloadPromises.set(rawSrc, promise);
  return promise;
}

// Start warming the keepsake photo immediately at app startup (while on PIN / earlier chapters)
// so it is already decoded and ready to paint instantaneously when Chapter 4 opens.
if (typeof window !== 'undefined') {
  const initialSrc =
    resolvePhotoSource(resolveSiteImage('finale')) ??
    resolvePhotoSource(PERSONAL_PHOTO_CONFIG.src);
  if (initialSrc) {
    void warmPhotoSource(initialSrc);
  }
}

export interface ScrapbookPhotoFrameProps {
  /**
   * Centralized single-photo configuration. Defaults to `PERSONAL_PHOTO_CONFIG`.
   */
  photo?: PersonalPhotoConfig;
  /**
   * Optional direct source override (preserves backward compatibility with Slide 8 props).
   */
  srcOverride?: string | null;
}

export const ScrapbookPhotoFrame: React.FC<ScrapbookPhotoFrameProps> = ({
  photo = PERSONAL_PHOTO_CONFIG,
  srcOverride,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const imgRef = useRef<HTMLImageElement | null>(null);

  const [savedSrc] = useState<string | null>(() => readSavedPhoto());

  const bundledSrc = resolvePhotoSource(BUNDLED_SITE_IMAGES.finale);
  const configuredSrc = resolvePhotoSource(
    srcOverride !== undefined ? srcOverride : photo.src
  );
  const rawEffectiveSrc =
    srcOverride !== undefined
      ? configuredSrc
      : bundledSrc ?? savedSrc ?? configuredSrc;
  const cachedEntry = rawEffectiveSrc
    ? photoCache.get(rawEffectiveSrc) ?? null
    : null;

  const [displaySrc, setDisplaySrc] = useState<string | null>(
    () => cachedEntry?.displaySrc ?? rawEffectiveSrc
  );
  const [hasLoadError, setHasLoadError] = useState(false);
  const [isLoaded, setIsLoaded] = useState<boolean>(
    () => Boolean(cachedEntry?.ready)
  );
  const [naturalDims, setNaturalDims] = useState<{
    width: number;
    height: number;
  } | null>(() => cachedEntry?.dims ?? null);

  const prevRawSrcRef = useRef<string | null>(rawEffectiveSrc);

  useEffect(() => {
    let cancelled = false;

    if (prevRawSrcRef.current !== rawEffectiveSrc) {
      prevRawSrcRef.current = rawEffectiveSrc;
      const entry = rawEffectiveSrc ? photoCache.get(rawEffectiveSrc) : null;
      setHasLoadError(false);
      setDisplaySrc(entry?.displaySrc ?? rawEffectiveSrc);
      setIsLoaded(Boolean(entry?.ready));
      setNaturalDims(entry?.dims ?? null);
    }

    if (rawEffectiveSrc) {
      const entry = photoCache.get(rawEffectiveSrc);
      if (entry?.ready) {
        setDisplaySrc(entry.displaySrc);
        setNaturalDims(entry.dims);
        setIsLoaded(true);
      } else {
        void warmPhotoSource(rawEffectiveSrc).then((warmed) => {
          if (cancelled || !warmed) return;
          setDisplaySrc(warmed.displaySrc);
          setNaturalDims(warmed.dims);
          setIsLoaded(true);
        });
      }
    }

    return () => {
      cancelled = true;
    };
  }, [rawEffectiveSrc]);

  // Synchronously detect already-cached / instant images before paint so they never flash hidden
  useIsomorphicLayoutEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      setNaturalDims((prev) =>
        prev?.width === img.naturalWidth && prev?.height === img.naturalHeight
          ? prev
          : { width: img.naturalWidth, height: img.naturalHeight }
      );
      setIsLoaded(true);
    }
  }, [displaySrc]);

  const showRealPhoto = shouldDisplayPhoto(displaySrc, hasLoadError);
  const frameAspectRatio = resolveFrameAspectRatio(
    naturalDims?.width ?? null,
    naturalDims?.height ?? null,
    showRealPhoto ? photo.aspectPreset : '4/5'
  );
  const objectPositionValue = formatObjectPosition(photo.objectPosition);

  const handleImageLoad = (event: React.SyntheticEvent<HTMLImageElement>) => {
    const img = event.currentTarget;
    if (img.naturalWidth > 0 && img.naturalHeight > 0) {
      const dims = {
        width: img.naturalWidth,
        height: img.naturalHeight,
      };
      setNaturalDims(dims);
      if (rawEffectiveSrc && displaySrc) {
        photoCache.set(rawEffectiveSrc, {
          displaySrc,
          dims,
          ready: true,
        });
      }
    }
    setIsLoaded(true);
  };

  const handleImageError = () => {
    // If a generated blob URL ever fails, fall back cleanly to the raw saved source first
    if (rawEffectiveSrc && displaySrc && displaySrc !== rawEffectiveSrc) {
      setDisplaySrc(rawEffectiveSrc);
      return;
    }
    setHasLoadError(true);
    setIsLoaded(false);
  };

  const ornamentTransition = {
    duration: prefersReducedMotion ? 0.08 : 0.36,
    delay: prefersReducedMotion ? 0 : 0.32,
    ease: MOTION_LANGUAGE.EASE_DREAMY,
  };

  return (
    <motion.div
      initial={
        prefersReducedMotion
          ? { opacity: 0 }
          : { opacity: 0, y: 16, scale: 0.96, rotate: -2.2 }
      }
      animate={{ opacity: 1, y: 0, scale: 1, rotate: -1 }}
      transition={{
        duration: prefersReducedMotion ? 0.1 : 0.44,
        ease: MOTION_LANGUAGE.EASE_DREAMY,
      }}
      className="relative w-full max-w-[325px] sm:max-w-[375px] lg:max-w-[392px] mx-auto pt-4 pb-3 px-3 sm:px-2"
    >
      {/* Subtle tilted blush cardstock mat tucked behind the single Polaroid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-3.5 sm:inset-x-3 top-6 bottom-4 rounded-[1.4rem] bg-gradient-to-br from-[#FFE5EC]/85 via-[#FFF6F2] to-[#EAE2FF]/65 border border-[#BD7892]/20 rotate-[2.4deg] shadow-[0_14px_30px_-20px_rgba(101,75,88,0.22)]"
      />

      {/* Delicate pastel washi tape strips on top corners (outside photo area) */}
      <motion.div
        aria-hidden="true"
        initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={ornamentTransition}
        className="scrapbook-tape pointer-events-none absolute top-1 left-7 sm:left-9 w-20 h-6 -rotate-[13deg] rounded-[3px] z-30"
      />
      <motion.div
        aria-hidden="true"
        initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ ...ornamentTransition, delay: prefersReducedMotion ? 0 : 0.36 }}
        className="scrapbook-tape pointer-events-none absolute top-1 right-7 sm:right-9 w-20 h-6 rotate-[12deg] rounded-[3px] z-30"
      />

      {/* Tiny sparkle & heart accents around frame perimeter (never obscuring photo) */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.7 }}
        animate={{ opacity: 0.85, scale: 1 }}
        transition={{ ...ornamentTransition, delay: prefersReducedMotion ? 0 : 0.4 }}
        className="pointer-events-none absolute top-7 right-0 sm:-right-1.5 text-[#D88FA9] animate-twinkle z-30"
      >
        <SparkleStar className="w-4 h-4" />
      </motion.div>
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.7 }}
        animate={{ opacity: 0.82, scale: 1 }}
        transition={{ ...ornamentTransition, delay: prefersReducedMotion ? 0 : 0.44 }}
        className="pointer-events-none absolute top-1/2 left-0 sm:-left-2 text-[#E59CB6] z-30"
      >
        <HeartMotif className="w-3.5 h-3.5" />
      </motion.div>

      {/* ONE Prominent Polaroid-Inspired Scrapbook Frame */}
      <figure
        className="scrapbook-polaroid relative z-20 rounded-[1.35rem] p-3.5 sm:p-4 pb-5 sm:pb-6"
        data-testid="scrapbook-photo-frame"
        data-photo-state={showRealPhoto ? (isLoaded ? 'loaded' : 'loading') : 'placeholder'}
      >
        {/* Subtle inner mat hairline */}
        <div
          className="relative w-full rounded-[0.9rem] overflow-hidden bg-gradient-to-br from-[#FFE5EC]/60 via-[#FFF9F2] to-[#EAE2FF]/50 border border-[#BD7892]/22"
          style={{
            aspectRatio: String(frameAspectRatio),
            maxHeight: 'min(420px, 52dvh)',
          }}
        >
          {/* Instant photograph reveal without stacked animation delays */}
          <div className="w-full h-full">
            {showRealPhoto && displaySrc ? (
              <div className="relative w-full h-full">
                {!isLoaded && (
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-br from-[#FFE5EC]/75 via-[#FFF6F2] to-[#EAE2FF]/65 animate-pulse"
                  />
                )}
                <img
                  ref={imgRef}
                  src={displaySrc}
                  alt={photo.alt}
                  onLoad={handleImageLoad}
                  onError={handleImageError}
                  decoding="sync"
                  loading="eager"
                  fetchPriority="high"
                  referrerPolicy="no-referrer"
                  data-testid="personal-photograph"
                  style={{
                    objectPosition: objectPositionValue,
                    objectFit: photo.objectFit,
                  }}
                  className={`w-full h-full block select-none transition-opacity duration-150 ${
                    isLoaded ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </div>
            ) : (
              <div
                className="w-full h-full p-6 flex flex-col items-center justify-center text-center border-2 border-dashed border-[#BD7892]/35 rounded-[0.85rem]"
                data-testid="photo-placeholder"
              >
                <div className="w-14 h-14 rounded-2xl bg-[#FFFDF9]/92 border border-[#BD7892]/25 flex items-center justify-center text-[#96506C] mb-3.5 shadow-xs">
                  <Camera className="w-6 h-6" aria-hidden="true" />
                </div>
                <p className="font-serif text-lg font-semibold text-[#4A3340] leading-snug [text-wrap:balance]">
                  {photo.placeholderTitle}
                </p>
                <p className="mt-2 text-xs sm:text-[13px] leading-relaxed text-[#7E6170] max-w-[225px]">
                  {photo.placeholderSubtitle}
                </p>
                <div
                  className="mt-3.5 flex items-center gap-2 text-[#BD7892]/80"
                  aria-hidden="true"
                >
                  <SparkleStar className="w-4 h-4" />
                  <HeartMotif className="w-4 h-4" />
                  <SparkleStar className="w-4 h-4" />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Classic Polaroid handwritten chin with tiny pastel flower */}
        <figcaption className="mt-3.5 sm:mt-4 px-1.5 flex items-center justify-between gap-2">
          <span className="font-hand text-[1.35rem] sm:text-[1.65rem] text-[#654B58] leading-tight min-w-0">
            {photo.caption}
          </span>
          <motion.span
            aria-hidden="true"
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, rotate: -12, scale: 0.85 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            transition={{ ...ornamentTransition, delay: prefersReducedMotion ? 0 : 0.38 }}
            className="inline-flex items-center gap-1 shrink-0"
          >
            <FlowerMotif className="w-6 h-6 sm:w-7 sm:h-7" />
          </motion.span>
        </figcaption>
      </figure>

      {/* Small pastel pink ribbon bow tucked onto the bottom-left Polaroid border */}
      <motion.div
        aria-hidden="true"
        initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.82, rotate: -8 }}
        animate={{ opacity: 1, scale: 1, rotate: -5 }}
        transition={{ ...ornamentTransition, delay: prefersReducedMotion ? 0 : 0.38 }}
        className="pointer-events-none absolute -bottom-0.5 left-0.5 sm:-left-1 z-30"
      >
        <RibbonBow className="w-11 h-7 sm:w-12 sm:h-8" />
      </motion.div>
    </motion.div>
  );
};
