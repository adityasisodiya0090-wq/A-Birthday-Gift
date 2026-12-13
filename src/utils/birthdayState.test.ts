import test from 'node:test';
import assert from 'node:assert/strict';
import {
  appendPinDigit,
  removeLastPinDigit,
  validatePin,
  clampSlideIndex,
  getNextSlideIndex,
  getPrevSlideIndex,
  resolveSwipeDirection,
  formatSlideProgress,
} from './birthdayState';
import { APP_CONFIG } from '../data/configuration';

test('PIN digit entry appends only single digits and respects 6-digit limit', () => {
  let pin = '';
  for (const ch of ['1', '2', 'a', '3', '4', '5', '6', '7']) {
    pin = appendPinDigit(pin, ch, APP_CONFIG.PIN_LENGTH);
  }
  assert.equal(pin, '123456');
});

test('Backspace removes the last entered PIN digit cleanly', () => {
  assert.equal(removeLastPinDigit('1234'), '123');
  assert.equal(removeLastPinDigit('1'), '');
  assert.equal(removeLastPinDigit(''), '');
});

test('PIN validates strictly after six digits are entered', () => {
  assert.equal(validatePin('12345', APP_CONFIG.BIRTHDAY_PIN, 6), 'incomplete');
  assert.equal(validatePin('123456', APP_CONFIG.BIRTHDAY_PIN, 6), 'valid');
  assert.equal(validatePin('654321', APP_CONFIG.BIRTHDAY_PIN, 6), 'invalid');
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
