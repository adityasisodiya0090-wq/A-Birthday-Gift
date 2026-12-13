import test from 'node:test';
import assert from 'node:assert/strict';
import {
  WISH_BURST_PARTICLES,
  WISH_COOLDOWN_MS,
  WISH_MESSAGES,
  canTriggerWish,
  pickNextWishIndex,
} from './finaleWishLogic.ts';

test('canTriggerWish allows first tap and blocks rapid repeated clicks during cooldown', () => {
  assert.equal(canTriggerWish(1000, null), true);
  assert.equal(canTriggerWish(1200, 1000, WISH_COOLDOWN_MS), false);
  assert.equal(canTriggerWish(1000 + WISH_COOLDOWN_MS - 1, 1000, WISH_COOLDOWN_MS), false);
  assert.equal(canTriggerWish(1000 + WISH_COOLDOWN_MS, 1000, WISH_COOLDOWN_MS), true);
});

test('pickNextWishIndex cycles cleanly through all birthday wish messages', () => {
  assert.equal(pickNextWishIndex(null, WISH_MESSAGES.length), 0);
  assert.equal(pickNextWishIndex(0, WISH_MESSAGES.length), 1);
  assert.equal(pickNextWishIndex(1, WISH_MESSAGES.length), 2);
  assert.equal(pickNextWishIndex(2, WISH_MESSAGES.length), 0);
});

test('wish burst stays lightweight within performance particle budget', () => {
  assert.ok(WISH_BURST_PARTICLES.length >= 6 && WISH_BURST_PARTICLES.length <= 12);
  assert.ok(WISH_MESSAGES[0].includes('wonderful surprises'));
});
