import React, { useState, useCallback, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import {
  resolveTeddyBehavior,
  type TeddyState,
  type TeddyExpression,
  type TeddySize,
} from './teddyConfig';

export type { TeddyState, TeddyExpression, TeddySize };

export interface TeddyProps {
  /** Primary semantic state controlling pose, prop, and motion */
  state?: TeddyState;
  /** Optional expression override; otherwise chosen automatically from `state` */
  expression?: TeddyExpression;
  /** Responsive size preset */
  size?: TeddySize;
  /** Toggle delicate pastel pink silk neck bow (default: true) */
  showBow?: boolean;
  /** Optional tiny handcrafted pastel birthday party hat for the grand finale */
  partyHat?: boolean;
  /** Optional gentle celebratory bounce layered onto the pose */
  festiveBounce?: boolean;
  /** Enable/disable animations (respects prefers-reduced-motion automatically) */
  animate?: boolean;
  /** Enable soft delighted plush reaction on hover/tap (default: true) */
  interactive?: boolean;
  /** Used when `state="letter"` to open/peek the mini envelope */
  envelopeOpen?: boolean;
  className?: string;
  label?: string;
}

const SIZE_CLASSES: Record<TeddySize, string> = {
  sm: 'w-28 h-28 sm:w-32 sm:h-32',
  md: 'w-36 h-36 sm:w-44 sm:h-44',
  lg: 'w-44 h-44 sm:w-56 sm:h-56',
  xl: 'w-52 h-52 sm:w-64 sm:h-64',
};

const TeddyComponent: React.FC<TeddyProps> = ({
  state = 'idle',
  expression: expressionOverride,
  size = 'md',
  showBow = true,
  partyHat = false,
  festiveBounce = false,
  animate = true,
  interactive = true,
  envelopeOpen = false,
  className = '',
  label = 'Soft cream-caramel plush teddy bear wearing a pastel pink bow',
}) => {
  const prefersReducedMotion = useReducedMotion();
  const shouldAnimate = animate && !prefersReducedMotion;
  const uid = React.useId().replace(/:/g, '');

  const [isReacting, setIsReacting] = useState(false);
  const reactTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (reactTimerRef.current !== null) {
        window.clearTimeout(reactTimerRef.current);
      }
    };
  }, []);

  const triggerGentleReaction = useCallback(() => {
    if (!interactive || !shouldAnimate) return;
    setIsReacting(true);
    if (reactTimerRef.current !== null) {
      window.clearTimeout(reactTimerRef.current);
    }
    reactTimerRef.current = window.setTimeout(() => {
      setIsReacting(false);
    }, 950);
  }, [interactive, shouldAnimate]);

  const behavior = resolveTeddyBehavior(state, expressionOverride);
  const effectiveExpression: TeddyExpression =
    isReacting && behavior.expression !== 'oops'
      ? 'bright'
      : behavior.expression;

  const isOops = effectiveExpression === 'oops';
  const showBalloons = state === 'balloons';
  const showFlowers = state === 'flowers';

  const bodyMotionClass = !shouldAnimate
    ? ''
    : behavior.hasBounce || festiveBounce
      ? 'animate-teddy-bounce'
      : behavior.hasBreathing
        ? 'animate-teddy-breathe'
        : '';

  const headMotionClass =
    shouldAnimate && behavior.hasHeadTilt ? 'animate-teddy-head' : '';

  const blinkMotionClass =
    shouldAnimate && behavior.canBlink && !isReacting
      ? 'animate-teddy-blink'
      : '';

  const handleKeyDown = useCallback(
    (event: React.KeyboardEvent<HTMLDivElement>) => {
      if (!interactive) return;
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        triggerGentleReaction();
      }
    },
    [interactive, triggerGentleReaction]
  );

  const hasExplicitSizeClass = /\b(w-|h-)/.test(className);

  return (
    <motion.div
      className={`relative inline-flex items-center justify-center select-none shrink-0 ${
        interactive ? 'cursor-pointer' : ''
      } ${hasExplicitSizeClass ? '' : SIZE_CLASSES[size]} ${className}`}
      data-teddy-state={state}
      data-teddy-expression={effectiveExpression}
      data-teddy-party-hat={partyHat ? 'true' : 'false'}
      role={interactive ? 'button' : 'img'}
      tabIndex={interactive ? 0 : undefined}
      aria-label={label}
      onClick={interactive ? triggerGentleReaction : undefined}
      onKeyDown={handleKeyDown}
      whileTap={
        interactive && shouldAnimate
          ? { scale: 0.94, y: 1, transition: { duration: 0.14 } }
          : undefined
      }
      animate={
        isOops && shouldAnimate
          ? { rotate: [0, -5, 5, -3, 0] }
          : isReacting && shouldAnimate
            ? { y: [0, -7, 0] }
            : { rotate: 0, y: 0 }
      }
      transition={{ duration: 0.45, ease: 'easeInOut' }}
    >
      {/* Subtle delighted heart puff when gently tapped */}
      <AnimatePresence>
        {isReacting && shouldAnimate && (
          <motion.svg
            key="react-heart"
            viewBox="0 0 24 24"
            className="pointer-events-none absolute -top-2 right-4 w-5 h-5 text-[#E592B0] z-20"
            initial={{ opacity: 0, y: 8, scale: 0.5 }}
            animate={{ opacity: [0, 1, 0], y: -16, scale: 1.05 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.85, ease: 'easeOut' }}
            aria-hidden="true"
          >
            <path
              d="M12 20.5C12 20.5 3.5 15.1 3.5 9.1C3.5 6.2 5.7 4 8.4 4C10.1 4 11.4 4.9 12 6.2C12.6 4.9 13.9 4 15.6 4C18.3 4 20.5 6.2 20.5 9.1C20.5 15.1 12 20.5 12 20.5Z"
              fill="currentColor"
            />
          </motion.svg>
        )}
      </AnimatePresence>

      <svg
        viewBox={behavior.viewBox}
        className="w-full h-full overflow-visible drop-shadow-[0_12px_22px_rgba(101,75,88,0.14)]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Unified handcrafted warm cream-caramel plush fur gradient */}
          <radialGradient id={`plush-fur-${uid}`} cx="38%" cy="28%" r="72%">
            <stop offset="0%" stopColor="#F7E4D0" />
            <stop offset="56%" stopColor="#E8C5A6" />
            <stop offset="100%" stopColor="#D3A27E" />
          </radialGradient>

          {/* Deeper plush shading for arms/legs/ears */}
          <radialGradient id={`plush-limb-${uid}`} cx="36%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#F3DAC2" />
            <stop offset="65%" stopColor="#E2B996" />
            <stop offset="100%" stopColor="#CC9974" />
          </radialGradient>

          {/* Velvety warm cream belly & muzzle */}
          <radialGradient id={`plush-cream-${uid}`} cx="48%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#FFFDF9" />
            <stop offset="72%" stopColor="#FDF2E6" />
            <stop offset="100%" stopColor="#F2DFCD" />
          </radialGradient>

          {/* Blush velvet ear & paw cushion */}
          <radialGradient id={`plush-pad-${uid}`} cx="50%" cy="40%" r="62%">
            <stop offset="0%" stopColor="#FFF0F4" />
            <stop offset="100%" stopColor="#F6CEDB" />
          </radialGradient>

          {/* Airbrushed soft rosy cheek blush */}
          <radialGradient id={`plush-cheek-${uid}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#F39DB8" stopOpacity="0.62" />
            <stop offset="65%" stopColor="#F8C0D2" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#F8C8D8" stopOpacity="0" />
          </radialGradient>

          {/* Delicate pastel pink satin silk bow */}
          <linearGradient id={`plush-bow-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FDE2EC" />
            <stop offset="52%" stopColor="#F5C0D3" />
            <stop offset="100%" stopColor="#DC95B0" />
          </linearGradient>

          {/* Plush heart gradient for LOVE state */}
          <radialGradient id={`plush-heart-${uid}`} cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#FFE8F0" />
            <stop offset="55%" stopColor="#F8C2D6" />
            <stop offset="100%" stopColor="#DE91AE" />
          </radialGradient>
        </defs>

        {/* Soft plush ground shadow */}
        <ellipse
          cx="110"
          cy="206"
          rx={showFlowers ? 76 : 54}
          ry="10"
          fill="#BD7892"
          opacity="0.14"
        />

        {/* BALLOONS PROP (behind arms, attached to right paw) */}
        {showBalloons && (
          <g className={shouldAnimate ? 'animate-teddy-balloons' : ''}>
            {/* Ribbon strings */}
            <path
              d="M161 124 C168 82, 154 38, 149 -6"
              stroke="#C98BA3"
              strokeWidth="1.6"
              strokeLinecap="round"
              opacity="0.78"
            />
            <path
              d="M161 124 C177 78, 183 28, 182 -24"
              stroke="#C98BA3"
              strokeWidth="1.6"
              strokeLinecap="round"
              opacity="0.78"
            />
            <path
              d="M161 124 C190 88, 206 50, 209 6"
              stroke="#C98BA3"
              strokeWidth="1.6"
              strokeLinecap="round"
              opacity="0.78"
            />

            {/* Soft Lavender balloon */}
            <g>
              <ellipse cx="147" cy="-30" rx="22" ry="27" fill="#EAE2FF" stroke="#C7B6EC" strokeWidth="1.4" />
              <ellipse cx="139" cy="-40" rx="5.5" ry="9.5" fill="#FFFFFF" opacity="0.65" transform="rotate(-18 139 -40)" />
              <path d="M144 -3 L150 -3 L147 2 Z" fill="#C7B6EC" />
            </g>

            {/* Blush Pink hero balloon */}
            <g>
              <ellipse cx="182" cy="-48" rx="25" ry="30" fill="#F8C8D8" stroke="#DE9BB4" strokeWidth="1.4" />
              <ellipse cx="174" cy="-60" rx="6" ry="10.5" fill="#FFFFFF" opacity="0.68" transform="rotate(-16 174 -60)" />
              <path d="M179 -18 L185 -18 L182 -13 Z" fill="#DE9BB4" />
            </g>

            {/* Warm Peach balloon */}
            <g>
              <ellipse cx="210" cy="-16" rx="20" ry="24" fill="#FFDCCB" stroke="#E5B197" strokeWidth="1.4" />
              <ellipse cx="203" cy="-24" rx="4.5" ry="8" fill="#FFFFFF" opacity="0.65" transform="rotate(-14 203 -24)" />
              <path d="M207 8 L213 8 L210 12 Z" fill="#E5B197" />
            </g>
          </g>
        )}

        {/* BACK FLOWERS LAYER (for FLOWERS state — framing behind seated plush) */}
        {showFlowers && (
          <g aria-hidden="true">
            {/* Soft botanical sage-rose leaves behind bear */}
            <path
              d="M36 188 C20 172, 18 154, 34 150 C46 147, 56 162, 52 184 Z"
              fill="#DCE9DC"
              stroke="#B4CBB6"
              strokeWidth="1.2"
            />
            <path
              d="M184 188 C200 172, 202 154, 186 150 C174 147, 164 162, 168 184 Z"
              fill="#DCE9DC"
              stroke="#B4CBB6"
              strokeWidth="1.2"
            />
            {/* Lavender side blossom left */}
            <g transform="translate(24, 160)">
              <circle cx="0" cy="-9" r="6" fill="#EAE2FF" stroke="#CFC2F2" strokeWidth="1" />
              <circle cx="8.5" cy="-2.8" r="6" fill="#EAE2FF" stroke="#CFC2F2" strokeWidth="1" />
              <circle cx="5.2" cy="7.2" r="6" fill="#EAE2FF" stroke="#CFC2F2" strokeWidth="1" />
              <circle cx="-5.2" cy="7.2" r="6" fill="#EAE2FF" stroke="#CFC2F2" strokeWidth="1" />
              <circle cx="-8.5" cy="-2.8" r="6" fill="#EAE2FF" stroke="#CFC2F2" strokeWidth="1" />
              <circle cx="0" cy="0" r="4.5" fill="#FFF2CE" stroke="#E0C38A" strokeWidth="1" />
            </g>
            {/* Peach side blossom right */}
            <g transform="translate(196, 162)">
              <circle cx="0" cy="-8.5" r="5.6" fill="#FFDCCB" stroke="#E5B69D" strokeWidth="1" />
              <circle cx="8" cy="-2.5" r="5.6" fill="#FFDCCB" stroke="#E5B69D" strokeWidth="1" />
              <circle cx="5" cy="6.8" r="5.6" fill="#FFDCCB" stroke="#E5B69D" strokeWidth="1" />
              <circle cx="-5" cy="6.8" r="5.6" fill="#FFDCCB" stroke="#E5B69D" strokeWidth="1" />
              <circle cx="-8" cy="-2.5" r="5.6" fill="#FFDCCB" stroke="#E5B69D" strokeWidth="1" />
              <circle cx="0" cy="0" r="4.2" fill="#FFF9F2" stroke="#D8A78E" strokeWidth="1" />
            </g>
          </g>
        )}

        {/* MAIN PLUSH BODY GROUP (breathing or gentle bounce) */}
        <g className={bodyMotionClass}>
          {/* Torso */}
          <path
            d="M64 148 C64 118, 84 108, 110 108 C136 108, 156 118, 156 148 C156 180, 138 196, 110 196 C82 196, 64 180, 64 148 Z"
            fill={`url(#plush-fur-${uid})`}
            stroke="#BF8C68"
            strokeWidth="1.45"
          />

          {/* Soft cream oval belly patch with delicate stitched seam */}
          <ellipse cx="110" cy="154" rx="28" ry="29" fill={`url(#plush-cream-${uid})`} />
          <ellipse
            cx="110"
            cy="154"
            rx="25"
            ry="26"
            stroke="#C79674"
            strokeWidth="0.9"
            strokeDasharray="2.5 3.5"
            opacity="0.34"
          />

          {/* Subtle plush shadow beneath chin */}
          <ellipse cx="110" cy="122" rx="30" ry="8" fill="#B57E5A" opacity="0.16" />

          {/* Rounded Plush Feet with blush pads & toe beans (identical across all poses) */}
          <g>
            {/* Left foot */}
            <ellipse
              cx="75"
              cy="189"
              rx="22"
              ry="16.5"
              transform="rotate(-14 75 189)"
              fill={`url(#plush-limb-${uid})`}
              stroke="#BF8C68"
              strokeWidth="1.45"
            />
            <ellipse
              cx="75"
              cy="190"
              rx="12.5"
              ry="8.5"
              transform="rotate(-14 75 190)"
              fill={`url(#plush-pad-${uid})`}
            />
            <circle cx="67.5" cy="182.5" r="2.2" fill="#E6A6BA" />
            <circle cx="74.5" cy="180.5" r="2.3" fill="#E6A6BA" />
            <circle cx="81.5" cy="182.5" r="2.2" fill="#E6A6BA" />

            {/* Right foot */}
            <ellipse
              cx="145"
              cy="189"
              rx="22"
              ry="16.5"
              transform="rotate(14 145 189)"
              fill={`url(#plush-limb-${uid})`}
              stroke="#BF8C68"
              strokeWidth="1.45"
            />
            <ellipse
              cx="145"
              cy="190"
              rx="12.5"
              ry="8.5"
              transform="rotate(14 145 190)"
              fill={`url(#plush-pad-${uid})`}
            />
            <circle cx="138.5" cy="182.5" r="2.2" fill="#E6A6BA" />
            <circle cx="145.5" cy="180.5" r="2.3" fill="#E6A6BA" />
            <circle cx="152.5" cy="182.5" r="2.2" fill="#E6A6BA" />
          </g>

          {/* ARMS BY STATE (strictly same plush limb proportions & colors) */}
          {state === 'idle' && (
            <g>
              <ellipse
                cx="61"
                cy="149"
                rx="13.5"
                ry="23.5"
                transform="rotate(20 61 149)"
                fill={`url(#plush-limb-${uid})`}
                stroke="#BF8C68"
                strokeWidth="1.45"
              />
              <ellipse
                cx="159"
                cy="149"
                rx="13.5"
                ry="23.5"
                transform="rotate(-20 159 149)"
                fill={`url(#plush-limb-${uid})`}
                stroke="#BF8C68"
                strokeWidth="1.45"
              />
            </g>
          )}

          {(state === 'sitting' || state === 'flowers') && (
            <g>
              {/* Cozy resting paws curved gently inward onto lap */}
              <ellipse
                cx="68"
                cy="152"
                rx="13.5"
                ry="23"
                transform="rotate(-22 68 152)"
                fill={`url(#plush-limb-${uid})`}
                stroke="#BF8C68"
                strokeWidth="1.45"
              />
              <ellipse
                cx="152"
                cy="152"
                rx="13.5"
                ry="23"
                transform="rotate(22 152 152)"
                fill={`url(#plush-limb-${uid})`}
                stroke="#BF8C68"
                strokeWidth="1.45"
              />
            </g>
          )}

          {state === 'happy' && (
            <g>
              <ellipse
                cx="57"
                cy="134"
                rx="13.5"
                ry="23.5"
                transform="rotate(-34 57 134)"
                fill={`url(#plush-limb-${uid})`}
                stroke="#BF8C68"
                strokeWidth="1.45"
              />
              <circle cx="49" cy="122" r="4.5" fill={`url(#plush-pad-${uid})`} />
              <ellipse
                cx="163"
                cy="134"
                rx="13.5"
                ry="23.5"
                transform="rotate(34 163 134)"
                fill={`url(#plush-limb-${uid})`}
                stroke="#BF8C68"
                strokeWidth="1.45"
              />
              <circle cx="171" cy="122" r="4.5" fill={`url(#plush-pad-${uid})`} />
            </g>
          )}

          {state === 'celebration' && (
            <g>
              <ellipse
                cx="54"
                cy="121"
                rx="13.5"
                ry="24.5"
                transform="rotate(-48 54 121)"
                fill={`url(#plush-limb-${uid})`}
                stroke="#BF8C68"
                strokeWidth="1.45"
              />
              <circle cx="44" cy="109" r="4.8" fill={`url(#plush-pad-${uid})`} />
              <ellipse
                cx="166"
                cy="121"
                rx="13.5"
                ry="24.5"
                transform="rotate(48 166 121)"
                fill={`url(#plush-limb-${uid})`}
                stroke="#BF8C68"
                strokeWidth="1.45"
              />
              <circle cx="176" cy="109" r="4.8" fill={`url(#plush-pad-${uid})`} />
            </g>
          )}

          {state === 'waving' && (
            <g>
              <ellipse
                cx="61"
                cy="149"
                rx="13.5"
                ry="23.5"
                transform="rotate(20 61 149)"
                fill={`url(#plush-limb-${uid})`}
                stroke="#BF8C68"
                strokeWidth="1.45"
              />
              <g className={shouldAnimate ? 'animate-teddy-wave' : ''}>
                <ellipse
                  cx="164"
                  cy="121"
                  rx="13.5"
                  ry="25"
                  transform="rotate(42 164 121)"
                  fill={`url(#plush-limb-${uid})`}
                  stroke="#BF8C68"
                  strokeWidth="1.45"
                />
                <circle cx="173" cy="109" r="4.8" fill={`url(#plush-pad-${uid})`} />
              </g>
            </g>
          )}

          {state === 'balloons' && (
            <g>
              <ellipse
                cx="61"
                cy="149"
                rx="13.5"
                ry="23.5"
                transform="rotate(20 61 149)"
                fill={`url(#plush-limb-${uid})`}
                stroke="#BF8C68"
                strokeWidth="1.45"
              />
              <ellipse
                cx="159"
                cy="132"
                rx="13.5"
                ry="24"
                transform="rotate(34 159 132)"
                fill={`url(#plush-limb-${uid})`}
                stroke="#BF8C68"
                strokeWidth="1.45"
              />
              {/* Tiny knot where paw holds balloon strings */}
              <circle cx="161" cy="124" r="3.4" fill="#F5C0D3" stroke="#BD7892" strokeWidth="1" />
            </g>
          )}

          {(state === 'love' || state === 'letter') && (
            <g>
              <ellipse
                cx="67"
                cy="148"
                rx="13.5"
                ry="23"
                transform="rotate(-34 67 148)"
                fill={`url(#plush-limb-${uid})`}
                stroke="#BF8C68"
                strokeWidth="1.45"
              />
              <ellipse
                cx="153"
                cy="148"
                rx="13.5"
                ry="23"
                transform="rotate(34 153 148)"
                fill={`url(#plush-limb-${uid})`}
                stroke="#BF8C68"
                strokeWidth="1.45"
              />
            </g>
          )}

          {/* HEAD GROUP (gentle head tilt, identical proportions & face across every pose) */}
          <g className={headMotionClass}>
            {/* Small Rounded Plush Ears */}
            <circle
              cx="67"
              cy="47"
              r="20"
              fill={`url(#plush-fur-${uid})`}
              stroke="#BF8C68"
              strokeWidth="1.45"
            />
            <circle cx="67" cy="48" r="11" fill={`url(#plush-pad-${uid})`} />

            <circle
              cx="153"
              cy="47"
              r="20"
              fill={`url(#plush-fur-${uid})`}
              stroke="#BF8C68"
              strokeWidth="1.45"
            />
            <circle cx="153" cy="48" r="11" fill={`url(#plush-pad-${uid})`} />

            {/* Soft Rounded Head */}
            <path
              d="M59 80 C59 48, 80 33, 110 33 C140 33, 161 48, 161 80 C161 107, 140 123, 110 123 C80 123, 59 107, 59 80 Z"
              fill={`url(#plush-fur-${uid})`}
              stroke="#BF8C68"
              strokeWidth="1.45"
            />

            {/* Subtle handcrafted center plush forehead stitch */}
            <path
              d="M110 34 L110 50"
              stroke="#BA8662"
              strokeWidth="1"
              strokeDasharray="2.2 3"
              opacity="0.3"
            />

            {/* Soft plush tuft */}
            <path
              d="M105 34 C107 28, 112 28, 114 33 C117 29, 120 31, 118 35"
              stroke="#BF8C68"
              strokeWidth="1.7"
              strokeLinecap="round"
              fill="none"
            />

            {/* Optional tiny handcrafted pastel birthday party hat (Grand Finale) */}
            {partyHat && (
              <g transform="translate(107, 34) rotate(-8)">
                {/* Pastel blush-lavender cone */}
                <path
                  d="M-19 2 L0 -36 L19 2 Q0 7 -19 2 Z"
                  fill="#F8C8D8"
                  stroke="#BD7892"
                  strokeWidth="1.35"
                  strokeLinejoin="round"
                />
                {/* Soft pastel stripe bands */}
                <path
                  d="M-13 -10 Q0 -6 13 -10"
                  stroke="#EAE2FF"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                  fill="none"
                />
                <path
                  d="M-8 -21 Q0 -18 8 -21"
                  stroke="#FFDCCB"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                  fill="none"
                />
                {/* Fluffy scalloped cream pom-pom brim */}
                <circle cx="-15" cy="2" r="4.2" fill="#FFFDF9" stroke="#DFB4C4" strokeWidth="1" />
                <circle cx="-7.5" cy="4.2" r="4.4" fill="#FFFDF9" stroke="#DFB4C4" strokeWidth="1" />
                <circle cx="0" cy="4.8" r="4.5" fill="#FFFDF9" stroke="#DFB4C4" strokeWidth="1" />
                <circle cx="7.5" cy="4.2" r="4.4" fill="#FFFDF9" stroke="#DFB4C4" strokeWidth="1" />
                <circle cx="15" cy="2" r="4.2" fill="#FFFDF9" stroke="#DFB4C4" strokeWidth="1" />
                {/* Top cream pom-pom */}
                <circle cx="0" cy="-38" r="5.5" fill="#FFFDF9" stroke="#DFB4C4" strokeWidth="1.1" />
                <circle cx="-1.5" cy="-39.5" r="1.6" fill="#FFE5EC" opacity="0.8" />
              </g>
            )}

            {/* Soft Velvety Cream Muzzle */}
            <ellipse cx="110" cy="92" rx="22" ry="15.5" fill={`url(#plush-cream-${uid})`} />
            <ellipse
              cx="110"
              cy="92"
              rx="19.5"
              ry="13.5"
              stroke="#D5A989"
              strokeWidth="0.8"
              opacity="0.3"
            />

            {/* Airbrushed Soft Rosy Cheeks */}
            <ellipse cx="75" cy="88" rx="13" ry="8.5" fill={`url(#plush-cheek-${uid})`} />
            <ellipse cx="145" cy="88" rx="13" ry="8.5" fill={`url(#plush-cheek-${uid})`} />

            {/* GENTLE EXPRESSIVE EYES */}
            {effectiveExpression === 'excited' ? (
              <g stroke="#492F3A" strokeWidth="3" strokeLinecap="round" fill="none">
                <path d="M81 77 Q88 68 95 77" />
                <path d="M125 77 Q132 68 139 77" />
              </g>
            ) : effectiveExpression === 'gentle' ? (
              <g stroke="#492F3A" strokeWidth="2.6" strokeLinecap="round" fill="none">
                <path d="M82 75 Q88 81 94 75" />
                <path d="M126 75 Q132 81 138 75" />
              </g>
            ) : (
              <g className={blinkMotionClass}>
                {/* Left expressive glossy eye */}
                <ellipse cx="88" cy="75" rx="5.2" ry="5.6" fill="#422933" />
                <circle cx="86.2" cy="72.8" r="2.1" fill="#FFFFFF" />
                <circle cx="90.2" cy="76.8" r="0.9" fill="#FFFFFF" opacity="0.85" />

                {/* Right expressive glossy eye */}
                <ellipse cx="132" cy="75" rx="5.2" ry="5.6" fill="#422933" />
                <circle cx="130.2" cy="72.8" r="2.1" fill="#FFFFFF" />
                <circle cx="134.2" cy="76.8" r="0.9" fill="#FFFFFF" opacity="0.85" />

                {/* Soft tiny eyebrows for bright / oops nuance */}
                {effectiveExpression === 'bright' && (
                  <g stroke="#8E6048" strokeWidth="1.6" strokeLinecap="round" opacity="0.55">
                    <path d="M83 64 Q88 61.5 93 64" />
                    <path d="M127 64 Q132 61.5 137 64" />
                  </g>
                )}
                {effectiveExpression === 'oops' && (
                  <g stroke="#6D4A56" strokeWidth="1.9" strokeLinecap="round">
                    <path d="M81 65 L93 67.5" />
                    <path d="M139 65 L127 67.5" />
                  </g>
                )}
              </g>
            )}

            {/* Tiny Friendly Embroidered Nose */}
            <path
              d="M104.5 85 C104.5 82, 115.5 82, 115.5 85 C115.5 88.5, 112 91.2, 110 91.2 C108 91.2, 104.5 88.5, 104.5 85 Z"
              fill="#583A46"
            />
            <ellipse cx="108.3" cy="84.4" rx="2.1" ry="1" fill="#9A7684" opacity="0.7" />

            {/* Subtle Stitched Smile by Expression */}
            {effectiveExpression === 'oops' ? (
              <circle
                cx="110"
                cy="98"
                r="3.4"
                stroke="#583A46"
                strokeWidth="2"
                fill="#FAD3E0"
              />
            ) : effectiveExpression === 'excited' ? (
              <path
                d="M102 94.5 Q110 104.5 118 94.5 Z"
                fill="#ECA0BA"
                stroke="#583A46"
                strokeWidth="1.9"
                strokeLinejoin="round"
              />
            ) : effectiveExpression === 'bright' ? (
              <path
                d="M110 91.2 L110 95.8 M101.5 94.5 Q106 101 110 96 Q114 101 118.5 94.5"
                stroke="#583A46"
                strokeWidth="2.1"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
            ) : (
              <path
                d="M110 91.2 L110 95.5 M103 95 Q106.5 99.5 110 95.8 Q113.5 99.5 117 95"
                stroke="#583A46"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
            )}
          </g>

          {/* SIGNATURE DELICATE PASTEL PINK SILK BOW */}
          {showBow && (
            <g transform="translate(110, 123)">
              {/* Soft ribbon tails */}
              <path
                d="M-3 3 L-11 18 L-4 14.5 L-1 3 Z"
                fill="#DE97B2"
                stroke="#BD7892"
                strokeWidth="0.9"
                strokeLinejoin="round"
              />
              <path
                d="M3 3 L11 18 L4 14.5 L1 3 Z"
                fill="#DE97B2"
                stroke="#BD7892"
                strokeWidth="0.9"
                strokeLinejoin="round"
              />
              {/* Left & right satin loops */}
              <path
                d="M-2 0 C-15 -10, -24 -4, -21.5 5 C-19.5 11.5, -8.5 9.5, -2 3 Z"
                fill={`url(#plush-bow-${uid})`}
                stroke="#BD7892"
                strokeWidth="1.15"
              />
              <path
                d="M2 0 C15 -10, 24 -4, 21.5 5 C19.5 11.5, 8.5 9.5, 2 3 Z"
                fill={`url(#plush-bow-${uid})`}
                stroke="#BD7892"
                strokeWidth="1.15"
              />
              {/* Satin crease highlights */}
              <path d="M-7 1 L-14 -1" stroke="#FFF9F2" strokeWidth="1.1" strokeLinecap="round" opacity="0.7" />
              <path d="M7 1 L14 -1" stroke="#FFF9F2" strokeWidth="1.1" strokeLinecap="round" opacity="0.7" />
              {/* Center knot */}
              <rect
                x="-4.6"
                y="-3"
                width="9.2"
                height="8.6"
                rx="4.2"
                fill="#F0B1C7"
                stroke="#BD7892"
                strokeWidth="1.1"
              />
            </g>
          )}

          {/* PROP: STITCHED PLUSH PINK HEART (LOVE state) */}
          {state === 'love' && (
            <g transform="translate(110, 155)">
              <path
                d="M0 19 C-16 8, -24 -2, -21.5 -11.5 C-19.5 -19.5, -8.5 -21.5, 0 -12.5 C8.5 -21.5, 19.5 -19.5, 21.5 -11.5 C24 -2, 16 8, 0 19 Z"
                fill={`url(#plush-heart-${uid})`}
                stroke="#BD7892"
                strokeWidth="1.55"
              />
              <path
                d="M-13 -10 C-10 -14.5, -5 -14, -3.5 -10.5"
                stroke="#FFFFFF"
                strokeWidth="2"
                strokeLinecap="round"
                opacity="0.75"
              />
              {/* Tiny paw tips hugging the sides of the heart */}
              <circle cx="-19" cy="2" r="5" fill={`url(#plush-limb-${uid})`} stroke="#BF8C68" strokeWidth="1.2" />
              <circle cx="19" cy="2" r="5" fill={`url(#plush-limb-${uid})`} stroke="#BF8C68" strokeWidth="1.2" />
            </g>
          )}

          {/* PROP: TINY BIRTHDAY ENVELOPE (LETTER state) */}
          {state === 'letter' && (
            <g transform="translate(110, 156)">
              <rect
                x="-28"
                y="-17"
                width="56"
                height="36"
                rx="6"
                fill="#FFFDF8"
                stroke="#BD7892"
                strokeWidth="1.55"
              />
              {envelopeOpen && (
                <motion.g
                  initial={shouldAnimate ? { y: 8, opacity: 0 } : false}
                  animate={{ y: -12, opacity: 1 }}
                  transition={{ duration: 0.4, ease: 'easeOut' }}
                >
                  <rect
                    x="-21"
                    y="-21"
                    width="42"
                    height="24"
                    rx="3.5"
                    fill="#FFE5EC"
                    stroke="#DC9AB3"
                    strokeWidth="1.15"
                  />
                  <path
                    d="M0 -13 C-2.8 -16, -6.5 -15, -6.5 -11.5 C-6.5 -8.5, 0 -4.5, 0 -4.5 C0 -4.5, 6.5 -8.5, 6.5 -11.5 C6.5 -15, 2.8 -16, 0 -13 Z"
                    fill="#BD7892"
                  />
                </motion.g>
              )}
              <path d="M-27 18 L-4 2 M27 18 L4 2" stroke="#E5B9C9" strokeWidth="1.3" />
              <path
                d={envelopeOpen ? 'M-27 -16 L0 -34 L27 -16 Z' : 'M-27 -16 L0 5 L27 -16 Z'}
                fill={envelopeOpen ? '#FFE8F0' : '#FAD6E3'}
                stroke="#BD7892"
                strokeWidth="1.45"
                strokeLinejoin="round"
              />
              {!envelopeOpen && <circle cx="0" cy="4" r="4.6" fill="#BD7892" />}
              {/* Paw tips holding envelope edges */}
              <circle cx="-27" cy="2" r="5" fill={`url(#plush-limb-${uid})`} stroke="#BF8C68" strokeWidth="1.2" />
              <circle cx="27" cy="2" r="5" fill={`url(#plush-limb-${uid})`} stroke="#BF8C68" strokeWidth="1.2" />
            </g>
          )}

          {/* SUBTLE CELEBRATION SPARKLES (CELEBRATION state) */}
          {state === 'celebration' && (
            <g aria-hidden="true">
              <path
                d="M32 54 C29 50, 24 51, 24 55 C24 59, 32 63, 32 63 C32 63, 40 59, 40 55 C40 51, 35 50, 32 54 Z"
                fill="#F8C8D8"
                stroke="#BD7892"
                strokeWidth="1.1"
              />
              <path
                d="M188 48 L190.2 53.5 L195.8 55.8 L190.2 58 L188 63.5 L185.8 58 L180.2 55.8 L185.8 53.5 Z"
                fill="#FFDCCB"
                stroke="#BD7892"
                strokeWidth="0.95"
              />
            </g>
          )}
        </g>

        {/* FOREGROUND DELICATE FLOWERS CLUSTER (FLOWERS state — sitting among blooms) */}
        {showFlowers && (
          <g aria-hidden="true">
            {/* Soft leaf sprigs tucked around feet */}
            <path
              d="M46 202 C36 192, 42 180, 56 184 C64 187, 64 198, 56 204 Z"
              fill="#DCE9DC"
              stroke="#B4CBB6"
              strokeWidth="1.1"
            />
            <path
              d="M174 202 C184 192, 178 180, 164 184 C156 187, 156 198, 164 204 Z"
              fill="#DCE9DC"
              stroke="#B4CBB6"
              strokeWidth="1.1"
            />
            {/* Blush pink foreground blossom left */}
            <g transform="translate(46, 195)">
              <circle cx="0" cy="-7.5" r="5.2" fill="#FFE5EC" stroke="#E0A1B8" strokeWidth="1" />
              <circle cx="7.2" cy="-2.2" r="5.2" fill="#FFE5EC" stroke="#E0A1B8" strokeWidth="1" />
              <circle cx="4.5" cy="6.2" r="5.2" fill="#FFE5EC" stroke="#E0A1B8" strokeWidth="1" />
              <circle cx="-4.5" cy="6.2" r="5.2" fill="#FFE5EC" stroke="#E0A1B8" strokeWidth="1" />
              <circle cx="-7.2" cy="-2.2" r="5.2" fill="#FFE5EC" stroke="#E0A1B8" strokeWidth="1" />
              <circle cx="0" cy="0" r="3.8" fill="#FFDCCB" stroke="#D89F86" strokeWidth="1" />
            </g>
            {/* Cream daisy foreground center */}
            <g transform="translate(110, 205)">
              <circle cx="0" cy="-6" r="4.2" fill="#FFFDF9" stroke="#E4C6D2" strokeWidth="0.9" />
              <circle cx="5.8" cy="-1.8" r="4.2" fill="#FFFDF9" stroke="#E4C6D2" strokeWidth="0.9" />
              <circle cx="3.6" cy="5" r="4.2" fill="#FFFDF9" stroke="#E4C6D2" strokeWidth="0.9" />
              <circle cx="-3.6" cy="5" r="4.2" fill="#FFFDF9" stroke="#E4C6D2" strokeWidth="0.9" />
              <circle cx="-5.8" cy="-1.8" r="4.2" fill="#FFFDF9" stroke="#E4C6D2" strokeWidth="0.9" />
              <circle cx="0" cy="0" r="3.2" fill="#F8C8D8" stroke="#BD7892" strokeWidth="0.9" />
            </g>
            {/* Soft blush-lavender blossom right */}
            <g transform="translate(174, 196)">
              <circle cx="0" cy="-7.5" r="5.2" fill="#F8D7E4" stroke="#D495AE" strokeWidth="1" />
              <circle cx="7.2" cy="-2.2" r="5.2" fill="#F8D7E4" stroke="#D495AE" strokeWidth="1" />
              <circle cx="4.5" cy="6.2" r="5.2" fill="#F8D7E4" stroke="#D495AE" strokeWidth="1" />
              <circle cx="-4.5" cy="6.2" r="5.2" fill="#F8D7E4" stroke="#D495AE" strokeWidth="1" />
              <circle cx="-7.2" cy="-2.2" r="5.2" fill="#F8D7E4" stroke="#D495AE" strokeWidth="1" />
              <circle cx="0" cy="0" r="3.8" fill="#FFF2CE" stroke="#DFC086" strokeWidth="1" />
            </g>
          </g>
        )}
      </svg>
    </motion.div>
  );
};

export const Teddy = React.memo(TeddyComponent);
