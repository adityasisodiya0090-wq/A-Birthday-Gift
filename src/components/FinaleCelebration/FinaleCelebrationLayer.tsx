import React from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { MOTION_LANGUAGE } from '../../data/atmosphereConfig';
import { WISH_BURST_PARTICLES } from './finaleWishLogic';
import {
  BalloonMotif,
  FlowerMotif,
  HeartMotif,
  RibbonBow,
  SparkleStar,
} from '../Decorations/Decorations';

const FINALE_CONFETTI = [
  { id: 'fc1', left: '5%', top: '4%', color: '#F8C8D8', delay: '0s', shape: 'circle' },
  { id: 'fc2', left: '14%', top: '8%', color: '#EAE2FF', delay: '0.7s', shape: 'rect' },
  { id: 'fc3', left: '26%', top: '2%', color: '#FFDCCB', delay: '1.3s', shape: 'heart' },
  { id: 'fc4', left: '41%', top: '5%', color: '#E29EB7', delay: '1.9s', shape: 'circle' },
  { id: 'fc5', left: '53%', top: '3%', color: '#F8C8D8', delay: '0.45s', shape: 'rect' },
  { id: 'fc6', left: '66%', top: '7%', color: '#FFDCCB', delay: '1.45s', shape: 'heart' },
  { id: 'fc7', left: '78%', top: '4%', color: '#EAE2FF', delay: '2.1s', shape: 'circle' },
  { id: 'fc8', left: '88%', top: '9%', color: '#F8C8D8', delay: '0.95s', shape: 'rect' },
  { id: 'fc9', left: '94%', top: '5%', color: '#D68EA8', delay: '1.7s', shape: 'circle' },
] as const;

export const FinaleCelebrationLayer: React.FC = React.memo(() => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden z-0"
      aria-hidden="true"
      data-testid="finale-celebration-layer"
    >
      {/* Subtle celebratory pastel radial aura behind the scrapbook */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: prefersReducedMotion ? 0.1 : 0.7, ease: 'easeOut' }}
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 26% 35%, rgba(248, 200, 216, 0.22) 0%, transparent 48%), radial-gradient(circle at 80% 24%, rgba(234, 226, 255, 0.24) 0%, transparent 44%), radial-gradient(circle at 74% 84%, rgba(255, 220, 203, 0.22) 0%, transparent 46%)',
        }}
      />

      {/* Step 5: Pastel balloons gently rising into the outer perimeter (never covering photo/text) */}
      <motion.div
        initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 44 }}
        animate={{ opacity: 0.72, y: 0 }}
        transition={{
          duration: prefersReducedMotion ? 0.12 : 0.9,
          delay: prefersReducedMotion ? 0 : 0.48,
          ease: MOTION_LANGUAGE.EASE_DREAMY,
        }}
        className="hidden lg:block absolute bottom-3 left-1"
      >
        <div className={prefersReducedMotion ? '' : 'animate-balloon-bob'}>
          <BalloonMotif className="w-7 h-12" tone="blush" />
        </div>
      </motion.div>

      <motion.div
        initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 52 }}
        animate={{ opacity: 0.76, y: 0 }}
        transition={{
          duration: prefersReducedMotion ? 0.12 : 0.95,
          delay: prefersReducedMotion ? 0 : 0.54,
          ease: MOTION_LANGUAGE.EASE_DREAMY,
        }}
        className="hidden sm:block absolute top-1 right-2 lg:right-3"
      >
        <div
          className={prefersReducedMotion ? '' : 'animate-balloon-bob'}
          style={{ animationDelay: '0.8s' }}
        >
          <BalloonMotif className="w-8 h-14" tone="lavender" />
        </div>
      </motion.div>

      <motion.div
        initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 40 }}
        animate={{ opacity: 0.7, y: 0 }}
        transition={{
          duration: prefersReducedMotion ? 0.12 : 0.95,
          delay: prefersReducedMotion ? 0 : 0.6,
          ease: MOTION_LANGUAGE.EASE_DREAMY,
        }}
        className="hidden lg:block absolute bottom-2 right-2"
      >
        <div
          className={prefersReducedMotion ? '' : 'animate-balloon-bob'}
          style={{ animationDelay: '1.5s' }}
        >
          <BalloonMotif className="w-7 h-12" tone="peach" />
        </div>
      </motion.div>

      {/* Step 6: Gentle falling pastel confetti (calm static dots under reduced motion) */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{
          duration: prefersReducedMotion ? 0.1 : 0.55,
          delay: prefersReducedMotion ? 0 : 0.56,
        }}
        className="absolute inset-0"
      >
        {FINALE_CONFETTI.map((piece) => (
          <div
            key={piece.id}
            className={`absolute ${prefersReducedMotion ? 'opacity-45' : 'animate-confetti'}`}
            style={{
              left: piece.left,
              top: piece.top,
              animationDelay: piece.delay,
            }}
          >
            {piece.shape === 'heart' ? (
              <HeartMotif className="w-3 h-3 text-[#E29EB7]/75" />
            ) : piece.shape === 'rect' ? (
              <span
                className="block w-2.5 h-1.5 rounded-[2px] opacity-85"
                style={{ backgroundColor: piece.color }}
              />
            ) : (
              <span
                className="block w-2 h-2 rounded-full opacity-85"
                style={{ backgroundColor: piece.color }}
              />
            )}
          </div>
        ))}
      </motion.div>

      {/* Step 7: Soft twinkling stars, tiny hearts, flowers & gently moving corner ribbons */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{
          duration: prefersReducedMotion ? 0.1 : 0.5,
          delay: prefersReducedMotion ? 0 : 0.64,
        }}
        className="absolute inset-0"
      >
        <div
          className={`absolute top-2 right-[18%] text-[#D88FA9]/75 ${
            prefersReducedMotion ? '' : 'animate-twinkle'
          }`}
        >
          <SparkleStar className="w-4 h-4" />
        </div>
        <div
          className={`hidden sm:block absolute bottom-3 left-3 opacity-80 ${
            prefersReducedMotion ? '' : 'animate-flower-sway'
          }`}
        >
          <FlowerMotif className="w-7 h-7" />
        </div>
        <div
          className={`hidden sm:block absolute top-16 right-4 opacity-75 ${
            prefersReducedMotion ? '' : 'animate-float-slow'
          }`}
          style={{ animationDelay: '0.6s' }}
        >
          <RibbonBow className="w-9 h-6" />
        </div>
        <div
          className={`absolute bottom-3 right-[44%] text-[#E59BB5]/65 ${
            prefersReducedMotion ? '' : 'animate-heart-drift'
          }`}
          style={{ animationDelay: '0.9s' }}
        >
          <HeartMotif className="w-3.5 h-3.5" />
        </div>
      </motion.div>
    </div>
  );
});

export interface WishBurstEffectProps {
  /** Incrementing trigger id; 0 means no burst yet */
  burstId: number;
}

export const WishBurstEffect: React.FC<WishBurstEffectProps> = React.memo(
  ({ burstId }) => {
    const prefersReducedMotion = useReducedMotion();

    if (burstId <= 0 || prefersReducedMotion) {
      return null;
    }

    return (
      <AnimatePresence>
        <div
          key={burstId}
          aria-hidden="true"
          data-testid="wish-burst-effect"
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-30"
        >
          {WISH_BURST_PARTICLES.map((particle) => (
            <motion.span
              key={particle.id}
              initial={{ opacity: 0, x: 0, y: 0, scale: 0.4, rotate: 0 }}
              animate={{
                opacity: [0, 1, 1, 0],
                x: particle.dx,
                y: particle.dy,
                scale: [0.5, 1.15, 0.9],
                rotate: particle.rotate,
              }}
              transition={{
                duration: 0.95,
                delay: particle.delay,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="absolute left-0 top-0"
              style={{ color: particle.color }}
            >
              {particle.kind === 'sparkle' ? (
                <SparkleStar className="w-4 h-4 drop-shadow-[0_0_5px_rgba(248,200,216,0.9)]" />
              ) : particle.kind === 'heart' ? (
                <HeartMotif className="w-3.5 h-3.5" />
              ) : (
                <span
                  className="block rounded-full"
                  style={{
                    width: `${particle.size}px`,
                    height: `${particle.size}px`,
                    backgroundColor: particle.color,
                  }}
                />
              )}
            </motion.span>
          ))}
        </div>
      </AnimatePresence>
    );
  }
);
