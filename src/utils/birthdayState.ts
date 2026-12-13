export type PinValidationResult = 'incomplete' | 'valid' | 'invalid';

/**
 * Appends a single numeric digit (0-9) to the entered PIN string up to `maxLength`.
 * Ignores non-digit characters and overflow beyond `maxLength`.
 */
export function appendPinDigit(
  currentPin: string,
  digit: string,
  maxLength: number
): string {
  if (!/^\d$/.test(digit)) {
    return currentPin;
  }
  if (currentPin.length >= maxLength) {
    return currentPin;
  }
  return currentPin + digit;
}

/**
 * Removes the last entered digit from the PIN string.
 */
export function removeLastPinDigit(currentPin: string): string {
  if (currentPin.length === 0) {
    return '';
  }
  return currentPin.slice(0, -1);
}

/**
 * Validates the entered PIN strictly after `pinLength` digits have been entered.
 */
export function validatePin(
  enteredPin: string,
  expectedPin: string,
  pinLength: number
): PinValidationResult {
  if (enteredPin.length < pinLength) {
    return 'incomplete';
  }
  return enteredPin === expectedPin ? 'valid' : 'invalid';
}

/**
 * Clamps a slide index within `[0, totalSlides - 1]`.
 */
export function clampSlideIndex(index: number, totalSlides: number): number {
  if (totalSlides <= 0) {
    return 0;
  }
  return Math.min(Math.max(0, index), totalSlides - 1);
}

/**
 * Returns the next valid slide index without advancing past the final slide.
 */
export function getNextSlideIndex(currentIndex: number, totalSlides: number): number {
  return clampSlideIndex(currentIndex + 1, totalSlides);
}

/**
 * Returns the previous valid slide index without moving before the first slide.
 */
export function getPrevSlideIndex(currentIndex: number, totalSlides: number): number {
  return clampSlideIndex(currentIndex - 1, totalSlides);
}

/**
 * Resolves touch swipe gesture deltas into slide navigation intent.
 * Requires predominantly horizontal movement exceeding `thresholdPx`.
 */
export function resolveSwipeDirection(
  deltaX: number,
  deltaY: number,
  thresholdPx: number
): 'next' | 'prev' | null {
  if (Math.abs(deltaX) < thresholdPx) {
    return null;
  }
  if (Math.abs(deltaY) > Math.abs(deltaX) * 0.85) {
    return null;
  }
  return deltaX < 0 ? 'next' : 'prev';
}

/**
 * Formats 0-based slide index as a 1-based progress label (e.g., "1/5").
 */
export function formatSlideProgress(currentIndex: number, totalSlides: number): string {
  const safeIndex = clampSlideIndex(currentIndex, totalSlides);
  return `${safeIndex + 1}/${totalSlides}`;
}
