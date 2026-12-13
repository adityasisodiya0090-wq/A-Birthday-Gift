import type {
  PhotoAspectPreset,
  PhotoFitMode,
  PhotoFocalPoint,
} from '../components/ScrapbookPhoto/photoFrameUtils';

export interface PersonalPhotoConfig {
  /**
   * SINGLE PERSONAL PHOTOGRAPH FOR SONAKSHI (Slide 8 only)
   *
   * How to insert Sonakshi's real photograph later:
   *   Option A (Public folder — easiest):
   *     1. Place the single photograph at `public/photos/sonakshi.jpg` (or `.png` / `.webp`).
   *     2. Change `src` below from `null` to `'/photos/sonakshi.jpg'`.
   *
   *   Option B (Static ES import):
   *     1. Place the photograph at `src/assets/sonakshi.jpg`.
   *     2. Add `import sonakshiPhoto from '../assets/sonakshi.jpg';` at the top of this file.
   *     3. Set `src: sonakshiPhoto`.
   *
   * Leave `src: null` when no photograph has been uploaded yet to display
   * the dedicated keepsake scrapbook placeholder.
   */
  src: string | null;

  /** Meaningful accessible description of Sonakshi's photograph */
  alt: string;

  /** Handwritten caption printed on the bottom chin of the Polaroid frame */
  caption: string;

  /**
   * How the photograph fits inside the scrapbook window.
   * - `'cover'` fills the frame cleanly (paired with `'natural'` aspect ratio so proportions stay intact).
   * - `'contain'` guarantees 100% of every edge is visible with zero cropping even on unusual ratios.
   */
  objectFit: PhotoFitMode;

  /**
   * Manual focal-point adjustment (`0`–`100` percent).
   * Default `{ x: 50, y: 22 }` keeps faces and heads safely framed in portraits.
   * Adjust `x` (left/right) or `y` (up/down) anytime if needed for your specific photo.
   */
  objectPosition: PhotoFocalPoint;

  /**
   * `'natural'` automatically adapts the Polaroid window to match the real photo's
   * original aspect ratio (portrait, square, or landscape) without distorting it.
   * You may also pin a preset such as `'4/5'`, `'3/4'`, `'1/1'`, or `'4/3'`.
   */
  aspectPreset: PhotoAspectPreset;

  /** Graceful placeholder copy shown before the real photograph is added */
  placeholderTitle: string;
  placeholderSubtitle: string;
}

export const PERSONAL_PHOTO_CONFIG: PersonalPhotoConfig = {
  src: null,
  alt: 'Personal birthday keepsake photograph of Sonakshi',
  caption: 'Sonakshi · Birthday Keepsake',
  objectFit: 'cover',
  objectPosition: { x: 50, y: 22 },
  aspectPreset: 'natural',
  placeholderTitle: 'A special photo goes here',
  placeholderSubtitle: 'Ready for your favourite photograph of Sonakshi',
};
