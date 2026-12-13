export type PhotoFitMode = 'cover' | 'contain';

export type PhotoAspectPreset = 'natural' | '4/5' | '3/4' | '1/1' | '4/3';

export interface PhotoFocalPoint {
  /** Horizontal focal point percentage (0 = left, 50 = center, 100 = right) */
  x: number;
  /** Vertical focal point percentage (0 = top, 25 = upper-center portrait safe, 100 = bottom) */
  y: number;
}

export const FRAME_ASPECT_BOUNDS = {
  MIN_RATIO: 0.72,
  MAX_RATIO: 1.38,
  DEFAULT_PLACEHOLDER_RATIO: 0.8, // 4:5 classic portrait Polaroid proportion
} as const;

const PRESET_RATIOS: Record<Exclude<PhotoAspectPreset, 'natural'>, number> = {
  '4/5': 0.8,
  '3/4': 0.75,
  '1/1': 1,
  '4/3': 4 / 3,
};

/**
 * Normalizes an optional photo source string so empty or whitespace-only
 * values are safely treated as missing (`null`).
 */
export function resolvePhotoSource(src: string | null | undefined): string | null {
  if (typeof src !== 'string') return null;
  const trimmed = src.trim();
  return trimmed.length > 0 ? trimmed : null;
}

/**
 * Clamps a focal coordinate into [0, 100] and formats a safe CSS `object-position`
 * string so manual adjustments never break image framing.
 */
export function formatObjectPosition(point: PhotoFocalPoint): string {
  const safeX = Number.isFinite(point.x)
    ? Math.min(100, Math.max(0, Math.round(point.x)))
    : 50;
  const safeY = Number.isFinite(point.y)
    ? Math.min(100, Math.max(0, Math.round(point.y)))
    : 22;
  return `${safeX}% ${safeY}%`;
}

/**
 * Computes an authentic aspect ratio for the single scrapbook photo window.
 *
 * - When `preset === 'natural'` and valid natural dimensions are available,
 *   the window adopts the photograph's true aspect ratio (clamped gently within
 *   scrapbook frame bounds) so proportions are preserved with minimal or zero cropping.
 * - Otherwise falls back to the chosen preset or the 4:5 Polaroid placeholder ratio.
 */
export function resolveFrameAspectRatio(
  naturalWidth: number | null,
  naturalHeight: number | null,
  preset: PhotoAspectPreset = 'natural'
): number {
  if (preset !== 'natural') {
    return PRESET_RATIOS[preset];
  }

  if (
    typeof naturalWidth === 'number' &&
    typeof naturalHeight === 'number' &&
    naturalWidth > 0 &&
    naturalHeight > 0 &&
    Number.isFinite(naturalWidth) &&
    Number.isFinite(naturalHeight)
  ) {
    const rawRatio = naturalWidth / naturalHeight;
    return Math.min(
      FRAME_ASPECT_BOUNDS.MAX_RATIO,
      Math.max(FRAME_ASPECT_BOUNDS.MIN_RATIO, Number(rawRatio.toFixed(4)))
    );
  }

  return FRAME_ASPECT_BOUNDS.DEFAULT_PLACEHOLDER_RATIO;
}

/**
 * Determines whether the real photograph should render or fall back cleanly
 * to the keepsake placeholder (e.g., before upload or if the asset fails to load).
 */
export function shouldDisplayPhoto(
  src: string | null | undefined,
  hasLoadError: boolean
): boolean {
  return resolvePhotoSource(src) !== null && !hasLoadError;
}
