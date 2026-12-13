import test from 'node:test';
import assert from 'node:assert/strict';
import {
  FRAME_ASPECT_BOUNDS,
  formatObjectPosition,
  resolveFrameAspectRatio,
  resolvePhotoSource,
  shouldDisplayPhoto,
} from './photoFrameUtils.ts';

test('resolvePhotoSource trims valid paths and treats empty or null values as missing', () => {
  assert.equal(resolvePhotoSource(null), null);
  assert.equal(resolvePhotoSource(undefined), null);
  assert.equal(resolvePhotoSource(''), null);
  assert.equal(resolvePhotoSource('   '), null);
  assert.equal(
    resolvePhotoSource('  /photos/sonakshi.jpg  '),
    '/photos/sonakshi.jpg'
  );
});

test('formatObjectPosition clamps focal coordinates cleanly into 0-100% range', () => {
  assert.equal(formatObjectPosition({ x: 50, y: 22 }), '50% 22%');
  assert.equal(formatObjectPosition({ x: -12, y: 140 }), '0% 100%');
  assert.equal(formatObjectPosition({ x: 33.4, y: 18.7 }), '33% 19%');
});

test('resolveFrameAspectRatio preserves natural portrait, square, and landscape ratios within scrapbook bounds', () => {
  // Standard 3:4 portrait stays authentic 0.75
  assert.equal(resolveFrameAspectRatio(900, 1200, 'natural'), 0.75);
  // Square 1:1 stays authentic 1
  assert.equal(resolveFrameAspectRatio(1080, 1080, 'natural'), 1);
  // Standard 4:3 landscape stays authentic 1.3333
  assert.equal(resolveFrameAspectRatio(1600, 1200, 'natural'), 1.3333);
  // Extreme panorama clamps gently to MAX_RATIO
  assert.equal(
    resolveFrameAspectRatio(3000, 1000, 'natural'),
    FRAME_ASPECT_BOUNDS.MAX_RATIO
  );
  // Extreme vertical image clamps gently to MIN_RATIO
  assert.equal(
    resolveFrameAspectRatio(500, 2000, 'natural'),
    FRAME_ASPECT_BOUNDS.MIN_RATIO
  );
  // Missing dimensions fall back to 4:5 Polaroid placeholder ratio
  assert.equal(
    resolveFrameAspectRatio(null, null, 'natural'),
    FRAME_ASPECT_BOUNDS.DEFAULT_PLACEHOLDER_RATIO
  );
});

test('shouldDisplayPhoto falls back gracefully when source is missing or errors on load', () => {
  assert.equal(shouldDisplayPhoto(null, false), false);
  assert.equal(shouldDisplayPhoto('   ', false), false);
  assert.equal(shouldDisplayPhoto('/photos/sonakshi.jpg', false), true);
  assert.equal(shouldDisplayPhoto('/photos/sonakshi.jpg', true), false);
});
