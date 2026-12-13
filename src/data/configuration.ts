/**
 * Central application configuration for "A Little Birthday World".
 *
 * Update `BIRTHDAY_PIN` here to change the six-digit entry code across the app.
 * Note: This PIN is a playful client-side birthday gate, not a security mechanism.
 */
export const APP_CONFIG = {
  APP_TITLE: 'A Little Birthday World',
  RECIPIENT_NAME: 'Sonakshi',

  /**
   * TEMPORARY DEVELOPMENT PIN — change this single constant whenever you want
   * to customize the 6-digit code (e.g., Sonakshi's birthday in DDMMYY format).
   */
  BIRTHDAY_PIN: '131210',
  PIN_LENGTH: 6,

  /** Four navigable chapters after the PIN lock screen (five total experiences) */
  TOTAL_SLIDES: 4,

  /** Minimum horizontal swipe distance (in px) to advance or go back on touch devices */
  SWIPE_THRESHOLD_PX: 48,

  /** Unlock animation sequence timings (ms) */
  UNLOCK_TIMINGS: {
    ENVELOPE_PRESENT_MS: 550,
    ENVELOPE_OPEN_MS: 1200,
    TRANSITION_TO_WORLD_MS: 2450,
    REDUCED_MOTION_TRANSITION_MS: 650,
  },

  /** Error shake duration before clearing an incorrect 6-digit PIN attempt */
  PIN_ERROR_RESET_MS: 750,
} as const;
