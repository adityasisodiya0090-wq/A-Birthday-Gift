import test from 'node:test';
import assert from 'node:assert/strict';
import { matchBundledImageSlot, SITE_IMAGE_STORAGE_KEYS } from './siteImages.ts';

test('matchBundledImageSlot resolves all four permanent image slots case-insensitively', () => {
  const mockGlob = {
    '../assets/photos/pin.JPG': '/assets/pin-abc123.jpg',
    '../assets/photos/friendship.png': '/assets/friendship-def456.png',
    '../assets/photos/appreciation.webp': '/assets/appreciation-ghi789.webp',
    '../assets/photos/finale.jpeg': '/assets/finale-jkl012.jpeg',
  };

  assert.equal(matchBundledImageSlot(mockGlob, 'pin'), '/assets/pin-abc123.jpg');
  assert.equal(
    matchBundledImageSlot(mockGlob, 'friendship'),
    '/assets/friendship-def456.png'
  );
  assert.equal(
    matchBundledImageSlot(mockGlob, 'appreciation'),
    '/assets/appreciation-ghi789.webp'
  );
  assert.equal(
    matchBundledImageSlot(mockGlob, 'finale'),
    '/assets/finale-jkl012.jpeg'
  );
});

test('matchBundledImageSlot returns null when a slot asset is missing or unrelated', () => {
  const mockGlob = {
    '../assets/photos/other-photo.jpg': '/assets/other.jpg',
    '../assets/photos/pin-backup.jpg': '/assets/pin-backup.jpg',
  };

  assert.equal(matchBundledImageSlot(mockGlob, 'pin'), null);
  assert.equal(matchBundledImageSlot(mockGlob, 'finale'), null);
});

test('SITE_IMAGE_STORAGE_KEYS preserves all four existing browser storage keys', () => {
  assert.equal(SITE_IMAGE_STORAGE_KEYS.pin, 'birthday-world-pin-screen-image');
  assert.equal(
    SITE_IMAGE_STORAGE_KEYS.friendship,
    'birthday-world-friendship-image'
  );
  assert.equal(
    SITE_IMAGE_STORAGE_KEYS.appreciation,
    'birthday-world-appreciation-image'
  );
  assert.equal(
    SITE_IMAGE_STORAGE_KEYS.finale,
    'birthday-world-keepsake-photo'
  );
});
