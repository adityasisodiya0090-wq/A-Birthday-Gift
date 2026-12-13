import React from 'react';
import { useReducedMotion } from 'motion/react';

export const BirthdayCake: React.FC<{ className?: string; candlesOut?: boolean }> = ({
  className = 'w-56 h-56 sm:w-64 sm:h-64',
  candlesOut = false,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const flameClass = prefersReducedMotion ? '' : 'animate-flame';

  return (
    <div
      className={`relative inline-flex items-center justify-center select-none ${className}`}
      role="img"
      aria-label={
        candlesOut
          ? 'Two-tier pastel birthday cake with blown-out candles and a dusty rose bow'
          : 'Two-tier pastel birthday cake with three lit candles and a dusty rose bow'
      }
    >
      <svg
        viewBox="0 0 240 230"
        fill="none"
        className="w-full h-full overflow-visible drop-shadow-[0_14px_24px_rgba(101,75,88,0.14)]"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Soft sparkles around cake */}
        <path
          d="M36 62 L38.5 69 L45.5 71.5 L38.5 74 L36 81 L33.5 74 L26.5 71.5 L33.5 69 Z"
          fill="#FFDCCB"
          stroke="#BD7892"
          strokeWidth="0.9"
          className={prefersReducedMotion ? '' : 'animate-twinkle'}
        />
        <path
          d="M204 54 L206 59.5 L211.5 61.5 L206 63.5 L204 69 L202 63.5 L196.5 61.5 L202 59.5 Z"
          fill="#EAE2FF"
          stroke="#BD7892"
          strokeWidth="0.9"
          className={prefersReducedMotion ? '' : 'animate-twinkle'}
        />

        {/* Cake stand / plate */}
        <ellipse cx="120" cy="204" rx="86" ry="13" fill="#FFFDF9" stroke="#E2B9C8" strokeWidth="1.6" />
        <ellipse cx="120" cy="199" rx="78" ry="10" fill="#FFE5EC" opacity="0.65" />

        {/* Bottom cake tier */}
        <rect
          x="48"
          y="138"
          width="144"
          height="58"
          rx="14"
          fill="#FFE5EC"
          stroke="#D799B0"
          strokeWidth="1.6"
        />
        {/* Bottom tier scalloped frosting drip */}
        <path
          d="M48 152 Q60 164 72 152 Q84 166 96 152 Q108 164 120 152 Q132 166 144 152 Q156 164 168 152 Q180 164 192 152 L192 146 C192 141 187 138 180 138 L60 138 C53 138 48 141 48 146 Z"
          fill="#FFF9F2"
          stroke="#E7C2CF"
          strokeWidth="1.2"
        />
        {/* Decorative pearl dots */}
        {[64, 86, 108, 132, 154, 176].map((cx) => (
          <circle key={cx} cx={cx} cy="178" r="3.2" fill="#FFF9F2" stroke="#D799B0" strokeWidth="1" />
        ))}

        {/* Top cake tier */}
        <rect
          x="74"
          y="88"
          width="92"
          height="52"
          rx="12"
          fill="#FFDCCB"
          stroke="#DCA590"
          strokeWidth="1.6"
        />
        {/* Top tier cream icing */}
        <path
          d="M74 102 Q85 113 96 102 Q108 114 120 102 Q132 114 144 102 Q155 113 166 102 L166 95 C166 91 162 88 156 88 L84 88 C78 88 74 91 74 95 Z"
          fill="#FFFDF8"
          stroke="#E4BDAC"
          strokeWidth="1.2"
        />

        {/* Delicate strawberries/berries on top rim */}
        <circle cx="88" cy="87" r="5" fill="#F29BB8" />
        <circle cx="152" cy="87" r="5" fill="#F29BB8" />
        <circle cx="120" cy="138" r="5.5" fill="#BD7892" />

        {/* Sweet ribbon bow at cake center */}
        <g transform="translate(120, 138)">
          <path d="M-2 0 C-12 -8, -19 -2, -17 5 C-15 10, -7 8, -2 2 Z" fill="#F8C8D8" stroke="#BD7892" strokeWidth="1.2" />
          <path d="M2 0 C12 -8, 19 -2, 17 5 C15 10, 7 8, 2 2 Z" fill="#F8C8D8" stroke="#BD7892" strokeWidth="1.2" />
          <circle cx="0" cy="1" r="3.6" fill="#BD7892" />
        </g>

        {/* Three striped candles */}
        {[
          { x: 96, height: 32, fill: '#EAE2FF', stripe: '#BD7892' },
          { x: 120, height: 38, fill: '#F8C8D8', stripe: '#FFF9F2' },
          { x: 144, height: 32, fill: '#FFE5EC', stripe: '#BD7892' },
        ].map((candle, i) => {
          const topY = 88 - candle.height;
          return (
            <g key={i}>
              <rect
                x={candle.x - 4.5}
                y={topY}
                width="9"
                height={candle.height}
                rx="3"
                fill={candle.fill}
                stroke="#C98FA6"
                strokeWidth="1.2"
              />
              <line
                x1={candle.x - 4}
                y1={topY + 10}
                x2={candle.x + 4}
                y2={topY + 6}
                stroke={candle.stripe}
                strokeWidth="1.5"
              />
              <line
                x1={candle.x - 4}
                y1={topY + 20}
                x2={candle.x + 4}
                y2={topY + 16}
                stroke={candle.stripe}
                strokeWidth="1.5"
              />
              {/* Wick */}
              <line
                x1={candle.x}
                y1={topY}
                x2={candle.x}
                y2={topY - 4}
                stroke="#654B58"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
              {/* Warm glow + Flame or gentle wish wisp */}
              {!candlesOut ? (
                <g className={flameClass}>
                  <circle cx={candle.x} cy={topY - 12} r="10" fill="#FFE0B2" opacity="0.45" />
                  <path
                    d={`M${candle.x} ${topY - 21} C${candle.x + 6} ${topY - 13}, ${candle.x + 5} ${topY - 5}, ${candle.x} ${topY - 5} C${candle.x - 5} ${topY - 5}, ${candle.x - 6} ${topY - 13}, ${candle.x} ${topY - 21} Z`}
                    fill="#FFB973"
                  />
                  <path
                    d={`M${candle.x} ${topY - 16} C${candle.x + 3} ${topY - 11}, ${candle.x + 2.5} ${topY - 7}, ${candle.x} ${topY - 7} C${candle.x - 2.5} ${topY - 7}, ${candle.x - 3} ${topY - 11}, ${candle.x} ${topY - 16} Z`}
                    fill="#FFF5CC"
                  />
                </g>
              ) : (
                <path
                  d={`M${candle.x} ${topY - 6} Q${candle.x + 3} ${topY - 13}, ${candle.x - 1} ${topY - 19}`}
                  stroke="#C9A8B6"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  fill="none"
                  opacity="0.65"
                  className={prefersReducedMotion ? '' : 'animate-float-slow'}
                />
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
};
