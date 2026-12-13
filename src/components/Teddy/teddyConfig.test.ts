import test from 'node:test';
import assert from 'node:assert/strict';
import {
  TEDDY_PROFILES,
  resolveTeddyBehavior,
  type TeddyState,
} from './teddyConfig.ts';

const REQUIRED_STATES: TeddyState[] = [
  'idle',
  'happy',
  'waving',
  'love',
  'sitting',
  'letter',
  'celebration',
  'balloons',
  'flowers',
];

test('all 9 required Teddy states have defined behavior profiles', () => {
  for (const state of REQUIRED_STATES) {
    const profile = TEDDY_PROFILES[state];
    assert.ok(profile, `Missing profile for state: ${state}`);
    assert.equal(profile.state, state);
    assert.ok(profile.viewBox.length > 0);
  }
});

test('idle state enables gentle breathing, head tilt, and natural blinking', () => {
  const behavior = resolveTeddyBehavior('idle');
  assert.equal(behavior.expression, 'calm');
  assert.equal(behavior.hasBreathing, true);
  assert.equal(behavior.canBlink, true);
  assert.equal(behavior.hasHeadTilt, true);
  assert.equal(behavior.hasBounce, false);
});

test('celebration and happy states enable cheerful bounce', () => {
  const celebration = resolveTeddyBehavior('celebration');
  const happy = resolveTeddyBehavior('happy');
  assert.equal(celebration.hasBounce, true);
  assert.equal(celebration.expression, 'excited');
  assert.equal(celebration.canBlink, false);
  assert.equal(happy.hasBounce, true);
  assert.equal(happy.expression, 'bright');
});

test('expression overrides respect closed-eye blinking and oops stillness', () => {
  const gentleLove = resolveTeddyBehavior('love', 'gentle');
  assert.equal(gentleLove.expression, 'gentle');
  assert.equal(gentleLove.canBlink, false);

  const oopsIdle = resolveTeddyBehavior('idle', 'oops');
  assert.equal(oopsIdle.expression, 'oops');
  assert.equal(oopsIdle.hasHeadTilt, false);
  assert.equal(oopsIdle.hasBounce, false);
  assert.equal(oopsIdle.canBlink, true);
});
