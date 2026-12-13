# A Little Birthday World

A pastel, interactive birthday experience for Sonakshi, built with React, TypeScript, Vite and Motion.

## Experience structure

The experience has five main parts: the four-digit PIN lock screen, followed by four navigable birthday chapters:

1. **Lock Screen** — the existing PIN entrance and unlock animation.
2. **Birthday Celebration** — birthday greeting, illustrated cake and an interactive candle wish.
3. **Appreciation Corner** — friendship and appreciation content, with tap-to-open appreciation cards.
4. **Letters & Wishes** — the personal envelope letter, supportive friendship note and birthday wishes in one scrollable chapter.
5. **Final Birthday Surprise** — the existing single-photo scrapbook finale, celebration and replay.

A small interactive sticker tray appears inside the birthday world. Tap a sticker to animate it and reveal a little message. The post-unlock chapter navigation contains four stops. Together with the PIN lock screen, this makes five main parts. Internal content is grouped within Appreciation and Letters rather than creating extra top-level navigation stops.

## Development

```bash
npm install
npm run dev
```

## Production build and checks

```bash
npm run lint
npm run build
```

## Personal photograph

The photo configuration is centralized in `src/data/personalPhotoConfig.ts`. Its `src` is currently `null`, so the finale will show its designed keepsake placeholder until the real photograph is supplied. To add it, place the one original image at `public/photos/sonakshi.jpg` and set `src` to `/photos/sonakshi.jpg`.

## PIN note

The PIN is a playful client-side gate, not real security. Change `BIRTHDAY_PIN` in `src/data/configuration.ts` before sharing if desired.
