export type PinValidationResult = 'incomplete' | 'valid' | 'invalid';

/**
 * Creates an empty fixed-length array of PIN input slots.
 */
export function createEmptyPinSlots(pinLength: number): string[] {
  return Array.from({ length: Math.max(0, pinLength) }, () => '');
}

/**
 * Normalizes a string to only ASCII numeric digits (0-9).
 */
export function sanitizePinDigits(value: string): string {
  return value.replace(/\D/g, '');
}

/**
 * Sets a single numeric digit at `index` in a fixed-length PIN slot array
 * and computes the next slot index to focus. Ignores non-numeric input.
 */
export function setPinSlotDigit(
  slots: readonly string[],
  index: number,
  rawDigit: string
): { slots: string[]; nextFocusIndex: number; changed: boolean } {
  const length = slots.length;
  if (index < 0 || index >= length) {
    return { slots: [...slots], nextFocusIndex: index, changed: false };
  }

  if (rawDigit === '') {
    const next = [...slots];
    const changed = next[index] !== '';
    next[index] = '';
    return { slots: next, nextFocusIndex: index, changed };
  }

  const digits = sanitizePinDigits(rawDigit);
  if (digits.length === 0) {
    return { slots: [...slots], nextFocusIndex: index, changed: false };
  }

  const digit = digits.slice(-1);
  const next = [...slots];
  next[index] = digit;
  const nextFocusIndex = Math.min(index + 1, length - 1);
  return { slots: next, nextFocusIndex, changed: true };
}

/**
 * Handles backspace at a given PIN slot:
 * - If the current slot has a digit, clears it and keeps focus on the current slot.
 * - If the current slot is empty and `index > 0`, clears the previous slot and moves focus back.
 */
export function removePinSlotDigit(
  slots: readonly string[],
  index: number
): { slots: string[]; nextFocusIndex: number; changed: boolean } {
  const length = slots.length;
  if (length === 0 || index < 0 || index >= length) {
    return { slots: [...slots], nextFocusIndex: 0, changed: false };
  }

  const next = [...slots];
  if (next[index] !== '') {
    next[index] = '';
    return { slots: next, nextFocusIndex: index, changed: true };
  }

  if (index > 0) {
    next[index - 1] = '';
    return { slots: next, nextFocusIndex: index - 1, changed: true };
  }

  return { slots: next, nextFocusIndex: 0, changed: false };
}

/**
 * Applies pasted or autofilled text into PIN slots starting at `startIndex`
 * (or index 0 when the pasted digits fill the full PIN length).
 */
export function applyPinPaste(
  slots: readonly string[],
  startIndex: number,
  rawText: string
): { slots: string[]; nextFocusIndex: number; changed: boolean } {
  const length = slots.length;
  const digits = sanitizePinDigits(rawText);
  if (length === 0 || digits.length === 0) {
    return { slots: [...slots], nextFocusIndex: Math.max(0, Math.min(startIndex, length - 1)), changed: false };
  }

  const next = [...slots];
  const baseIndex = digits.length >= length ? 0 : Math.max(0, Math.min(startIndex, length - 1));
  let lastFilled = baseIndex;

  for (let i = 0; i < digits.length && baseIndex + i < length; i++) {
    next[baseIndex + i] = digits[i];
    lastFilled = baseIndex + i;
  }

  const nextFocusIndex = Math.min(lastFilled + 1, length - 1);
  return { slots: next, nextFocusIndex, changed: true };
}

/**
 * Returns true only when every slot holds a single numeric digit (0-9).
 */
export function isPinComplete(slots: readonly string[], pinLength: number): boolean {
  return (
    slots.length === pinLength &&
    slots.every((digit) => /^\d$/.test(digit))
  );
}

/**
 * Counts how many PIN slots currently hold a valid numeric digit.
 */
export function countEnteredPinDigits(slots: readonly string[]): number {
  return slots.filter((digit) => /^\d$/.test(digit)).length;
}

/**
 * Joins PIN slots into a string representation.
 */
export function pinSlotsToString(slots: readonly string[]): string {
  return slots.join('');
}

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
 * Validates the entered PIN strictly after `pinLength` numeric digits have been entered.
 */
export function validatePin(
  enteredPin: string,
  expectedPin: string,
  pinLength: number
): PinValidationResult {
  if (enteredPin.length < pinLength || !/^\d+$/.test(enteredPin)) {
    return 'incomplete';
  }
  if (enteredPin.length !== pinLength) {
    return 'invalid';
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
