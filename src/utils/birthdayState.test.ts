import test from 'node:test';
import assert from 'node:assert/strict';
import {
  appendPinDigit,
  applyPinPaste,
  countEnteredPinDigits,
  createEmptyPinSlots,
  isPinComplete,
  pinSlotsToString,
  removeLastPinDigit,
  removePinSlotDigit,
  setPinSlotDigit,
  validatePin,
  clampSlideIndex,
  getNextSlideIndex,
  getPrevSlideIndex,
  resolveSwipeDirection,
  formatSlideProgress,
} from './birthdayState.ts';
import { APP_CONFIG } from '../data/configuration.ts';

test('APP_CONFIG enforces a 4-digit numeric birthday PIN', () => {
  assert.equal(APP_CONFIG.PIN_LENGTH, 4);
  assert.equal(APP_CONFIG.BIRTHDAY_PIN.length, 4);
  assert.match(APP_CONFIG.BIRTHDAY_PIN, /^\d{4}$/);
});

test('PIN digit entry appends only single digits and respects 4-digit limit', () => {
  let pin = '';
  for (const ch of ['1', '3', 'a', '1', '2', '9', '0']) {
    pin = appendPinDigit(pin, ch, APP_CONFIG.PIN_LENGTH);
  }
  assert.equal(pin, '1312');
});

test('Backspace removes the last entered PIN digit cleanly', () => {
  assert.equal(removeLastPinDigit('1312'), '131');
  assert.equal(removeLastPinDigit('1'), '');
  assert.equal(removeLastPinDigit(''), '');
});

test('PIN validates strictly after four numeric digits are entered', () => {
  assert.equal(validatePin('131', APP_CONFIG.BIRTHDAY_PIN, APP_CONFIG.PIN_LENGTH), 'incomplete');
  assert.equal(validatePin('13a2', APP_CONFIG.BIRTHDAY_PIN, APP_CONFIG.PIN_LENGTH), 'incomplete');
  assert.equal(
    validatePin(APP_CONFIG.BIRTHDAY_PIN, APP_CONFIG.BIRTHDAY_PIN, APP_CONFIG.PIN_LENGTH),
    'valid'
  );
  assert.equal(validatePin('9999', APP_CONFIG.BIRTHDAY_PIN, APP_CONFIG.PIN_LENGTH), 'invalid');
  assert.equal(validatePin('131210', APP_CONFIG.BIRTHDAY_PIN, APP_CONFIG.PIN_LENGTH), 'invalid');
});

test('Slot-based PIN entry auto-advances, blocks non-numeric input, and supports editing previous slots', () => {
  let slots = createEmptyPinSlots(APP_CONFIG.PIN_LENGTH);
  assert.deepEqual(slots, ['', '', '', '']);

  // Non-numeric input is rejected
  const rejected = setPinSlotDigit(slots, 0, 'x');
  assert.equal(rejected.changed, false);
  assert.deepEqual(rejected.slots, ['', '', '', '']);

  // Enter digits 1, 9, 1, advancing focus 0 -> 1 -> 2 -> 3
  const step1 = setPinSlotDigit(slots, 0, '1');
  assert.equal(step1.nextFocusIndex, 1);
  const step2 = setPinSlotDigit(step1.slots, 1, '9');
  assert.equal(step2.nextFocusIndex, 2);
  const step3 = setPinSlotDigit(step2.slots, 2, '1');
  assert.equal(step3.nextFocusIndex, 3);
  assert.equal(isPinComplete(step3.slots, APP_CONFIG.PIN_LENGTH), false);
  assert.equal(countEnteredPinDigits(step3.slots), 3);

  // Edit previous slot 1 from '9' to '3'
  const edited = setPinSlotDigit(step3.slots, 1, '3');
  assert.deepEqual(edited.slots, ['1', '3', '1', '']);
  assert.equal(edited.nextFocusIndex, 2);

  // Fill final slot 3 to complete PIN
  const step4 = setPinSlotDigit(edited.slots, 3, '2');
  assert.equal(isPinComplete(step4.slots, APP_CONFIG.PIN_LENGTH), true);
  assert.equal(pinSlotsToString(step4.slots), '1312');
});

test('Slot-based backspace clears current digit or steps back to clear previous slot', () => {
  const filled = ['1', '3', '', ''];
  // Backspace on empty slot 2 clears slot 1 and moves focus to 1
  const back1 = removePinSlotDigit(filled, 2);
  assert.deepEqual(back1.slots, ['1', '', '', '']);
  assert.equal(back1.nextFocusIndex, 1);

  // Backspace on filled slot 0 clears slot 0 and keeps focus at 0
  const back2 = removePinSlotDigit(back1.slots, 0);
  assert.deepEqual(back2.slots, ['', '', '', '']);
  assert.equal(back2.nextFocusIndex, 0);
});

test('PIN paste filters non-numeric characters and fills up to 4 digits', () => {
  const empty = createEmptyPinSlots(APP_CONFIG.PIN_LENGTH);
  const pasted = applyPinPaste(empty, 0, ' 13-12-99 ');
  assert.equal(pasted.changed, true);
  assert.deepEqual(pasted.slots, ['1', '3', '1', '2']);
  assert.equal(isPinComplete(pasted.slots, APP_CONFIG.PIN_LENGTH), true);

  const nonNumeric = applyPinPaste(empty, 0, 'abcd');
  assert.equal(nonNumeric.changed, false);
  assert.deepEqual(nonNumeric.slots, ['', '', '', '']);
});

test('Chapter navigation stays strictly within 4 chapters after the PIN gate', () => {
  assert.equal(clampSlideIndex(-3, 4), 0);
  assert.equal(clampSlideIndex(12, 4), 3);
  assert.equal(getPrevSlideIndex(0, 4), 0);
  assert.equal(getPrevSlideIndex(2, 4), 1);
  assert.equal(getNextSlideIndex(0, 4), 1);
  assert.equal(getNextSlideIndex(3, 4), 3);
});

test('Swipe direction detection handles horizontal swipes and ignores vertical scroll', () => {
  assert.equal(resolveSwipeDirection(-80, 10, 48), 'next');
  assert.equal(resolveSwipeDirection(85, -12, 48), 'prev');
  assert.equal(resolveSwipeDirection(-30, 0, 48), null);
  assert.equal(resolveSwipeDirection(-60, 90, 48), null);
});

test('Chapter progress formats cleanly as 1/4 through 4/4', () => {
  assert.equal(formatSlideProgress(0, 4), '1/4');
  assert.equal(formatSlideProgress(2, 4), '3/4');
  assert.equal(formatSlideProgress(3, 4), '4/4');
});
