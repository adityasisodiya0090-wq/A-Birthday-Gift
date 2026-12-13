import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import {
  getSceneAtmosphere,
  computeParallaxOffset,
  MOTION_LANGUAGE,
  type AtmosphereScene,
  type BalloonTone,
  type FloatingDecorationItem,
} from '../../data/atmosphereConfig';

interface MotifProps {
  className?: string;
}

export const HeartMotif: React.FC<MotifProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path
      d="M12 20.5C12 20.5 3.5 15.1 3.5 9.1C3.5 6.2 5.7 4 8.4 4C10.1 4 11.4 4.9 12 6.2C12.6 4.9 13.9 4 15.6 4C18.3 4 20.5 6.2 20.5 9.1C20.5 15.1 12 20.5 12 20.5Z"
      fill="currentColor"
    />
  </svg>
);

export const RibbonBow: React.FC<MotifProps> = ({ className = 'w-10 h-6' }) => (
  <svg viewBox="0 0 64 40" fill="none" className={className} aria-hidden="true">
    <path d="M29 22 L20 37 L29 31 Z" fill="#C47C98" />
    <path d="M35 22 L44 37 L35 31 Z" fill="#C47C98" />
    <path
      d="M30 18 C18 4, 4 10, 7 21 C10 30, 23 27, 30 20 Z"
      fill="#F8C8D8"
      stroke="#BD7892"
      strokeWidth="1.8"
    />
    <path
      d="M34 18 C46 4, 60 10, 57 21 C54 30, 41 27, 34 20 Z"
      fill="#F8C8D8"
      stroke="#BD7892"
      strokeWidth="1.8"
    />
    <circle cx="32" cy="19" r="5.5" fill="#E8A4BD" stroke="#BD7892" strokeWidth="1.6" />
  </svg>
);

export const SparkleStar: React.FC<MotifProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path
      d="M12 2L14.3 9.7L22 12L14.3 14.3L12 22L9.7 14.3L2 12L9.7 9.7L12 2Z"
      fill="currentColor"
    />
  </svg>
);

export const FlowerMotif: React.FC<MotifProps> = ({ className = 'w-8 h-8' }) => (
  <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
    <circle cx="20" cy="10" r="6.5" fill="#FFE5EC" stroke="#E0A5BC" strokeWidth="1.2" />
    <circle cx="29.5" cy="16.8" r="6.5" fill="#FFE5EC" stroke="#E0A5BC" strokeWidth="1.2" />
    <circle cx="25.8" cy="28" r="6.5" fill="#FFE5EC" stroke="#E0A5BC" strokeWidth="1.2" />
    <circle cx="14.2" cy="28" r="6.5" fill="#FFE5EC" stroke="#E0A5BC" strokeWidth="1.2" />
    <circle cx="10.5" cy="16.8" r="6.5" fill="#FFE5EC" stroke="#E0A5BC" strokeWidth="1.2" />
    <circle cx="20" cy="20" r="5" fill="#FFDCCB" stroke="#D9A389" strokeWidth="1.2" />
  </svg>
);

export const SoftCloud: React.FC<MotifProps> = ({ className = 'w-20 h-11' }) => (
  <svg viewBox="0 0 120 64" fill="none" className={className} aria-hidden="true">
    <path
      d="M24 54 C12 54, 6 46, 8 36 C10 27, 18 23, 27 24 C32 11, 47 6, 61 12 C72 4, 92 7, 98 21 C109 21, 116 29, 115 39 C114 48, 106 54, 95 54 Z"
      fill="#FFFDF9"
      stroke="#EAE2FF"
      strokeWidth="2"
    />
  </svg>
);

const BALLOON_PALETTES: Record<BalloonTone, { fill: string; stroke: string }> = {
  blush: { fill: '#F8C8D8', stroke: '#DF9BB4' },
  lavender: { fill: '#EAE2FF', stroke: '#C6B4EB' },
  peach: { fill: '#FFDCCB', stroke: '#E5B096' },
};

export const BalloonMotif: React.FC<MotifProps & { tone?: BalloonTone }> = ({
  className = 'w-10 h-16',
  tone = 'blush',
}) => {
  const palette = BALLOON_PALETTES[tone];
  return (
    <svg viewBox="0 0 48 84" fill="none" className={className} aria-hidden="true">
      <ellipse
        cx="24"
        cy="26"
        rx="18"
        ry="22"
        fill={palette.fill}
        stroke={palette.stroke}
        strokeWidth="1.5"
      />
      <ellipse
        cx="17.5"
        cy="17"
        rx="4.2"
        ry="7.5"
        fill="#FFFFFF"
        opacity="0.62"
        transform="rotate(-16 17.5 17)"
      />
      <path d="M21 48 L27 48 L24 53 Z" fill={palette.stroke} />
      <path
        d="M24 53 C28 61, 19 69, 25 81"
        stroke="#C78AA1"
        strokeWidth="1.35"
        strokeLinecap="round"
        opacity="0.65"
      />
    </svg>
  );
};

export const MiniEnvelopeMotif: React.FC<MotifProps> = ({ className = 'w-7 h-5' }) => (
  <svg viewBox="0 0 36 26" fill="none" className={className} aria-hidden="true">
    <rect
      x="2"
      y="2"
      width="32"
      height="22"
      rx="4"
      fill="#FFF9F2"
      stroke="#BD7892"
      strokeWidth="1.6"
    />
    <path
      d="M3 4 L18 15 L33 4"
      stroke="#BD7892"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="18" cy="14" r="3" fill="#F8C8D8" />
  </svg>
);

/* Reusable animated floating decoration primitives */
interface FloatingItemProps {
  size?: 'sm' | 'md' | 'lg';
  rotate?: number;
  delaySec?: number;
  tone?: BalloonTone;
}

const HEART_SIZES = { sm: 'w-4 h-4', md: 'w-6 h-6', lg: 'w-7 h-7' };
const SPARKLE_SIZES = { sm: 'w-3.5 h-3.5', md: 'w-5 h-5', lg: 'w-6 h-6' };
const BOW_SIZES = { sm: 'w-9 h-5', md: 'w-11 h-7', lg: 'w-13 h-8' };
const FLOWER_SIZES = { sm: 'w-7 h-7', md: 'w-9 h-9', lg: 'w-11 h-11' };
const CLOUD_SIZES = { sm: 'w-16 h-9', md: 'w-22 h-12', lg: 'w-28 h-15' };
const BALLOON_SIZES = { sm: 'w-8 h-14', md: 'w-10 h-18', lg: 'w-12 h-20' };

export const FloatingHeart: React.FC<FloatingItemProps> = React.memo(
  ({ size = 'md', rotate = 0, delaySec = 0 }) => (
    <div
      className="animate-heart-drift text-[#DC94AE]/70"
      style={{ animationDelay: `${delaySec}s` }}
    >
      <div style={{ transform: `rotate(${rotate}deg)` }}>
        <HeartMotif className={HEART_SIZES[size]} />
      </div>
    </div>
  )
);

export const FloatingSparkle: React.FC<FloatingItemProps> = React.memo(
  ({ size = 'md', delaySec = 0 }) => (
    <div
      className="animate-twinkle text-[#C9859F]/70 sm:drop-shadow-[0_0_6px_rgba(248,200,216,0.9)]"
      style={{ animationDelay: `${delaySec}s` }}
    >
      <SparkleStar className={SPARKLE_SIZES[size]} />
    </div>
  )
);

export const FloatingBow: React.FC<FloatingItemProps> = React.memo(
  ({ size = 'md', rotate = 0, delaySec = 0 }) => (
    <div
      className="animate-float-slow opacity-75"
      style={{ animationDelay: `${delaySec}s` }}
    >
      <div style={{ transform: `rotate(${rotate}deg)` }}>
        <RibbonBow className={BOW_SIZES[size]} />
      </div>
    </div>
  )
);

export const FloatingFlower: React.FC<FloatingItemProps> = React.memo(
  ({ size = 'md', delaySec = 0 }) => (
    <div
      className="animate-flower-sway opacity-80"
      style={{ animationDelay: `${delaySec}s` }}
    >
      <FlowerMotif className={FLOWER_SIZES[size]} />
    </div>
  )
);

export const FloatingCloud: React.FC<FloatingItemProps> = React.memo(
  ({ size = 'md', delaySec = 0 }) => (
    <div
      className="animate-cloud-glide opacity-80"
      style={{ animationDelay: `${delaySec}s` }}
    >
      <SoftCloud className={CLOUD_SIZES[size]} />
    </div>
  )
);

export const FloatingBalloon: React.FC<FloatingItemProps> = React.memo(
  ({ size = 'md', delaySec = 0, tone = 'blush' }) => (
    <div
      className="animate-balloon-bob opacity-80"
      style={{ animationDelay: `${delaySec}s` }}
    >
      <BalloonMotif className={BALLOON_SIZES[size]} tone={tone} />
    </div>
  )
);

const renderDecorationItem = (item: FloatingDecorationItem) => {
  switch (item.kind) {
    case 'heart':
      return <FloatingHeart size={item.size} rotate={item.rotate} delaySec={item.delaySec} />;
    case 'sparkle':
      return <FloatingSparkle size={item.size} delaySec={item.delaySec} />;
    case 'bow':
      return <FloatingBow size={item.size} rotate={item.rotate} delaySec={item.delaySec} />;
    case 'flower':
      return <FloatingFlower size={item.size} delaySec={item.delaySec} />;
    case 'cloud':
      return <FloatingCloud size={item.size} delaySec={item.delaySec} />;
    case 'balloon':
      return <FloatingBalloon size={item.size} delaySec={item.delaySec} tone={item.tone} />;
  }
};

export const ConfettiLayer: React.FC<{ density?: 'subtle' | 'celebration' }> = React.memo(
  ({ density = 'subtle' }) => {
    const pieces =
      density === 'celebration'
        ? [
            { left: '6%', top: '8%', color: '#F8C8D8', delay: '0s', shape: 'circle' },
            { left: '15%', top: '16%', color: '#EAE2FF', delay: '0.6s', shape: 'rect' },
            { left: '24%', top: '6%', color: '#FFDCCB', delay: '1.1s', shape: 'heart' },
            { left: '36%', top: '12%', color: '#BD7892', delay: '1.8s', shape: 'circle' },
            { left: '48%', top: '4%', color: '#F8C8D8', delay: '0.4s', shape: 'rect' },
            { left: '62%', top: '10%', color: '#FFDCCB', delay: '1.4s', shape: 'circle' },
            { left: '74%', top: '6%', color: '#EAE2FF', delay: '2.1s', shape: 'heart' },
            { left: '84%', top: '14%', color: '#F8C8D8', delay: '0.9s', shape: 'rect' },
            { left: '92%', top: '8%', color: '#BD7892', delay: '1.6s', shape: 'circle' },
          ]
        : [
            { left: '9%', top: '12%', color: '#F8C8D8', delay: '0s', shape: 'circle' },
            { left: '26%', top: '8%', color: '#EAE2FF', delay: '1.1s', shape: 'rect' },
            { left: '74%', top: '10%', color: '#FFDCCB', delay: '0.6s', shape: 'circle' },
            { left: '88%', top: '16%', color: '#BD7892', delay: '1.8s', shape: 'rect' },
          ];

    return (
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        {pieces.map((p, idx) => (
          <span
            key={idx}
            className="absolute animate-confetti"
            style={{
              left: p.left,
              top: p.top,
              animationDelay: p.delay,
            }}
          >
            {p.shape === 'heart' ? (
              <HeartMotif className="w-3.5 h-3.5 text-[#BD7892]/75" />
            ) : p.shape === 'rect' ? (
              <span
                className="block w-2.5 h-1.5 rounded-xs"
                style={{ backgroundColor: p.color }}
              />
            ) : (
              <span
                className="block w-2 h-2 rounded-full"
                style={{ backgroundColor: p.color }}
              />
            )}
          </span>
        ))}
      </div>
    );
  }
);

export interface AmbientBackdropProps {
  /** Slide-specific atmosphere scene ('pin' or 'slide-1'..'slide-8') */
  scene?: AtmosphereScene;
  /** Backwards-compatible fallback if scene is omitted */
  variant?: 'pin' | 'world';
}

/**
 * Layered, slide-aware dreamy atmosphere with diffused pastel glows,
 * curated peripheral decorations, and zero-rerender subtle desktop parallax.
 */
export const AmbientBackdrop: React.FC<AmbientBackdropProps> = React.memo(
  ({ scene, variant = 'world' }) => {
    const prefersReducedMotion = useReducedMotion();
    const containerRef = useRef<HTMLDivElement | null>(null);

    const resolvedScene: AtmosphereScene =
      scene ?? (variant === 'pin' ? 'pin' : 'slide-1');
    const atmosphere = getSceneAtmosphere(resolvedScene);

    // Subtle desktop pointer parallax updating CSS variables directly (zero React re-renders)
    useEffect(() => {
      if (prefersReducedMotion || typeof window === 'undefined') return;
      const supportsHoverPointer = window.matchMedia(
        '(hover: hover) and (pointer: fine)'
      ).matches;
      if (!supportsHoverPointer) return;

      let rafId: number | null = null;
      let targetX = 0;
      let targetY = 0;

      const applyOffsets = () => {
        rafId = null;
        const el = containerRef.current;
        if (!el) return;
        const layer1 = computeParallaxOffset(targetX, targetY, 1, true);
        const layer2 = computeParallaxOffset(targetX, targetY, 2, true);
        el.style.setProperty('--parallax-x-1', `${layer1.x}px`);
        el.style.setProperty('--parallax-y-1', `${layer1.y}px`);
        el.style.setProperty('--parallax-x-2', `${layer2.x}px`);
        el.style.setProperty('--parallax-y-2', `${layer2.y}px`);
      };

      const onPointerMove = (event: PointerEvent) => {
        const vw = window.innerWidth || 1;
        const vh = window.innerHeight || 1;
        targetX = (event.clientX / vw) * 2 - 1;
        targetY = (event.clientY / vh) * 2 - 1;
        if (rafId === null) {
          rafId = window.requestAnimationFrame(applyOffsets);
        }
      };

      const onPointerLeave = () => {
        targetX = 0;
        targetY = 0;
        if (rafId === null) {
          rafId = window.requestAnimationFrame(applyOffsets);
        }
      };

      window.addEventListener('pointermove', onPointerMove, { passive: true });
      window.addEventListener('pointerleave', onPointerLeave, { passive: true });

      return () => {
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('pointerleave', onPointerLeave);
        if (rafId !== null) {
          window.cancelAnimationFrame(rafId);
        }
      };
    }, [prefersReducedMotion]);

    const depth1Items = atmosphere.decorations.filter((item) => item.depth === 1);
    const depth2Items = atmosphere.decorations.filter((item) => item.depth === 2);

    return (
      <div
        ref={containerRef}
        data-atmosphere-scene={resolvedScene}
        className="pointer-events-none fixed inset-0 overflow-hidden z-0"
        aria-hidden="true"
      >
        {/* Layered diffused pastel glow orbs (smooth CSS radial gradients, no heavy blur filters) */}
        <div
          className="absolute -top-20 -left-20 w-[300px] h-[300px] sm:-top-24 sm:-left-24 sm:w-[560px] sm:h-[560px] rounded-full animate-orb-breathe transition-all duration-700"
          style={{
            background: `radial-gradient(circle, ${atmosphere.orbColors[0]} 0%, transparent 68%)`,
          }}
        />
        <div
          className="absolute -top-14 -right-20 w-[280px] h-[280px] sm:-top-16 sm:-right-24 sm:w-[520px] sm:h-[520px] rounded-full animate-orb-breathe transition-all duration-700"
          style={{
            background: `radial-gradient(circle, ${atmosphere.orbColors[1]} 0%, transparent 68%)`,
            animationDelay: '2.5s',
          }}
        />
        <div
          className="absolute -bottom-24 left-1/2 -translate-x-1/2 w-[360px] h-[260px] sm:-bottom-28 sm:w-[760px] sm:h-[420px] rounded-full animate-orb-breathe transition-all duration-700"
          style={{
            background: `radial-gradient(circle, ${atmosphere.orbColors[2]} 0%, transparent 70%)`,
            animationDelay: '4.5s',
          }}
        />

        {/* Optional subtle celebratory confetti layer on Slides 2 & 8 */}
        {atmosphere.hasAmbientConfetti && <ConfettiLayer density="subtle" />}

        {/* Smooth cross-fade between slide-specific floating decorations */}
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div
            key={resolvedScene}
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
            transition={{
              duration: prefersReducedMotion ? 0.05 : 0.45,
              ease: MOTION_LANGUAGE.EASE_DREAMY,
            }}
            className="absolute inset-0"
          >
            {/* Depth Layer 1 (near-background, gentler parallax) */}
            <div className="parallax-layer-1 absolute inset-0">
              {depth1Items.map((item) => (
                <div
                  key={item.id}
                  className={`absolute ${item.desktopOnly ? 'hidden md:block' : 'block'}`}
                  style={{
                    top: item.top,
                    left: item.left,
                    right: item.right,
                  }}
                >
                  {renderDecorationItem(item)}
                </div>
              ))}
            </div>

            {/* Depth Layer 2 (closer foreground accents, slightly deeper parallax) */}
            <div className="parallax-layer-2 absolute inset-0">
              {depth2Items.map((item) => (
                <div
                  key={item.id}
                  className={`absolute ${item.desktopOnly ? 'hidden md:block' : 'block'}`}
                  style={{
                    top: item.top,
                    left: item.left,
                    right: item.right,
                  }}
                >
                  {renderDecorationItem(item)}
                </div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    );
  }
);
