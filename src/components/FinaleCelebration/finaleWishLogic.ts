export const WISH_COOLDOWN_MS = 1800;

export const WISH_MESSAGES = [
  'May this year be full of wonderful surprises!',
  'Wishing you bright days, big laughs, and happy moments ahead!',
  'May every little dream you carry find its way to you!',
] as const;

export interface WishBurstParticle {
  id: string;
  kind: 'sparkle' | 'heart' | 'dot';
  dx: number;
  dy: number;
  color: string;
  size: number;
  delay: number;
  rotate: number;
}

/**
 * Curated, lightweight set of 10 burst particles so each wish tap feels
 * celebratory while staying fast and smooth on mobile devices.
 */
export const WISH_BURST_PARTICLES: readonly WishBurstParticle[] = [
  { id: 'w1', kind: 'sparkle', dx: -68, dy: -46, color: '#BD7892', size: 14, delay: 0, rotate: -18 },
  { id: 'w2', kind: 'heart', dx: -38, dy: -66, color: '#F29BB8', size: 12, delay: 0.04, rotate: -12 },
  { id: 'w3', kind: 'dot', dx: -10, dy: -74, color: '#FFDCCB', size: 8, delay: 0.02, rotate: 0 },
  { id: 'w4', kind: 'sparkle', dx: 22, dy: -70, color: '#C9849E', size: 15, delay: 0.05, rotate: 16 },
  { id: 'w5', kind: 'heart', dx: 56, dy: -52, color: '#E8A4BD', size: 12, delay: 0.03, rotate: 14 },
  { id: 'w6', kind: 'dot', dx: 76, dy: -22, color: '#EAE2FF', size: 9, delay: 0.06, rotate: 0 },
  { id: 'w7', kind: 'sparkle', dx: -76, dy: -14, color: '#E59BB5', size: 12, delay: 0.05, rotate: -22 },
  { id: 'w8', kind: 'dot', dx: -52, dy: 24, color: '#F8C8D8', size: 7, delay: 0.07, rotate: 0 },
  { id: 'w9', kind: 'dot', dx: 48, dy: 22, color: '#FFDCCB', size: 7, delay: 0.04, rotate: 0 },
  { id: 'w10', kind: 'heart', dx: 6, dy: -50, color: '#BD7892', size: 11, delay: 0.08, rotate: 8 },
] as const;

/**
 * Pure cooldown guard preventing repeated rapid clicks from spawning
 * excessive simultaneous celebration effects.
 */
export function canTriggerWish(
  nowMs: number,
  lastTriggeredAtMs: number | null,
  cooldownMs: number = WISH_COOLDOWN_MS
): boolean {
  if (lastTriggeredAtMs === null) return true;
  return nowMs - lastTriggeredAtMs >= cooldownMs;
}

/**
 * Cycles deterministically through the warm birthday wish messages.
 */
export function pickNextWishIndex(
  currentIndex: number | null,
  totalMessages: number = WISH_MESSAGES.length
): number {
  if (totalMessages <= 0) return 0;
  if (currentIndex === null || currentIndex < 0) return 0;
  return (currentIndex + 1) % totalMessages;
}
