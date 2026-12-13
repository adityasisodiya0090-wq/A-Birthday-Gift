import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { BIRTHDAY_CONTENT, WishItem } from '../data/birthdayContent';
import { Teddy } from '../components/Teddy/Teddy';
import {
  FlowerMotif,
  HeartMotif,
  SoftCloud,
  SparkleStar,
} from '../components/Decorations/Decorations';

const renderWishMotif = (motif: WishItem['motif']) => {
  switch (motif) {
    case 'flower':
      return <FlowerMotif className="w-6 h-6 shrink-0" />;
    case 'cloud':
      return <SoftCloud className="w-8 h-5 shrink-0" />;
    case 'sun':
      return <HeartMotif className="w-5 h-5 text-[#BD7892] shrink-0" />;
    case 'star':
    case 'sparkle':
    default:
      return <SparkleStar className="w-5 h-5 text-[#96506C] shrink-0" />;
  }
};

export const WishesSlide: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const content = BIRTHDAY_CONTENT.slides.wishes;

  return (
    <div className="relative py-2 sm:py-3">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-9 items-center">
        {/* Left: Dreaming Teddy on a cloud with heading */}
        <div className="lg:col-span-4 flex flex-col items-center lg:items-start text-center lg:text-left">
          <p className="text-xs sm:text-sm font-semibold tracking-wide text-[#96506C]">
            {content.kicker}
          </p>

          <h2 className="mt-2.5 text-3xl sm:text-4xl lg:text-[2.6rem] font-semibold text-[#4A3340] leading-[1.15]">
            {content.heading}
          </h2>

          <p className="mt-3 text-base text-[#654B58] leading-relaxed max-w-sm">
            {content.subtitle}
          </p>

          <div className="relative mt-4 sm:mt-5 flex items-center justify-center w-full max-w-[280px] mx-auto">
            <div className="absolute -top-1 right-4 sm:right-6 text-[#BD7892]/70 animate-twinkle" aria-hidden="true">
              <SparkleStar className="w-5 h-5" />
            </div>
            <div className="absolute top-5 left-2 sm:left-4 opacity-85" aria-hidden="true">
              <SoftCloud className="w-14 h-8 sm:w-16 sm:h-9" />
            </div>
            <Teddy
              state="flowers"
              expression="smiling"
              size="lg"
              className="w-36 h-36 sm:w-52 sm:h-52"
              label="Plush teddy bear sitting peacefully among delicate pastel flowers"
            />
          </div>
        </div>

        {/* Right: 5 distinct wishes laid out cleanly */}
        <div className="lg:col-span-8">
          <ul
            className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4"
            aria-label="Birthday wishes"
          >
            {content.items.map((wish, idx) => {
              const spanFullOnDesktop = idx === content.items.length - 1;
              return (
                <motion.li
                  key={wish.id}
                  initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  className={`card-dreamy-hover rounded-2xl ${wish.accentBg} border border-[#BD7892]/20 px-4 py-3.5 sm:px-5 sm:py-4 text-left flex items-start gap-3 sm:gap-3.5 ${
                    spanFullOnDesktop ? 'sm:col-span-2' : ''
                  }`}
                >
                  <div className="mt-0.5 flex items-center justify-center w-9 h-9 rounded-xl bg-[#FFFDF9]/85 border border-[#BD7892]/15 shrink-0">
                    {renderWishMotif(wish.motif)}
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-serif text-lg font-semibold text-[#4A3340] leading-snug">
                      {wish.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#654B58]">
                      {wish.detail}
                    </p>
                  </div>
                </motion.li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
};
