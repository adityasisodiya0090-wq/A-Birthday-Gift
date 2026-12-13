import test from 'node:test';
import assert from 'node:assert/strict';
import {
  SCENE_ATMOSPHERES,
  getSceneForSlide,
  getSceneAtmosphere,
  computeParallaxOffset,
  type AtmosphereScene,
} from './atmosphereConfig.ts';

const ALL_SCENES: AtmosphereScene[] = [
  'pin',
  'slide-1',
  'slide-2',
  'slide-3',
  'slide-4',
  'slide-5',
  'slide-6',
  'slide-7',
  'slide-8',
];

test('every screen (PIN + four navigable chapters) has a curated, lightweight atmosphere within DOM budget', () => {
  for (const scene of ALL_SCENES) {
    const config = getSceneAtmosphere(scene);
    assert.equal(config.scene, scene);
    assert.equal(config.orbColors.length, 3);
    assert.ok(
      config.decorations.length >= 5 && config.decorations.length <= 10,
      `Scene ${scene} should stay lightweight (5-10 decorations), got ${config.decorations.length}`
    );
  }
  assert.equal(Object.keys(SCENE_ATMOSPHERES).length, 9);
});

test('slide indices map safely to slide-1 through slide-8 scenes', () => {
  assert.equal(getSceneForSlide(-2), 'slide-1');
  assert.equal(getSceneForSlide(0), 'slide-1');
  assert.equal(getSceneForSlide(4), 'slide-5');
  assert.equal(getSceneForSlide(7), 'slide-8');
  assert.equal(getSceneForSlide(99), 'slide-8');
});

test('celebratory slides (2 and 8) enable subtle ambient confetti while calm slides keep it off', () => {
  assert.equal(getSceneAtmosphere('slide-2').hasAmbientConfetti, true);
  assert.equal(getSceneAtmosphere('slide-8').hasAmbientConfetti, true);
  assert.equal(getSceneAtmosphere('slide-6').hasAmbientConfetti, false);
  assert.equal(getSceneAtmosphere('pin').hasAmbientConfetti, false);
});

test('pointer parallax stays subtle, scales by depth, and zeroes when disabled', () => {
  assert.deepEqual(computeParallaxOffset(1, -1, 2, false), { x: 0, y: 0 });
  assert.deepEqual(computeParallaxOffset(1, 0.5, 2, true, 12), { x: 12, y: 6 });
  assert.deepEqual(computeParallaxOffset(1, 0.5, 1, true, 12), { x: 6, y: 3 });
  assert.deepEqual(computeParallaxOffset(5, -5, 2, true, 10), { x: 10, y: -10 });
});
