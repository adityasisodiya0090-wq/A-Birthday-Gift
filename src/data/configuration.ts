/**
 * Central application configuration for "A Little Birthday World".
 *
 * Update `BIRTHDAY_PIN` here to change the four-digit entry code across the app.
 * Note: This PIN is a playful client-side birthday gate, not a security mechanism.
 */
export const APP_CONFIG = {
  APP_TITLE: 'A Little Birthday World',
  RECIPIENT_NAME: 'Sonakshi',

  /**
   * 4-digit birthday PIN (DDMM format, preserving the original '1312' prefix from '131210').
   * Change this single constant whenever you want to customize the 4-digit code.
   */
  BIRTHDAY_PIN: '1312',
  PIN_LENGTH: 4,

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

  /** Error shake duration before clearing an incorrect 4-digit PIN attempt */
  PIN_ERROR_RESET_MS: 750,
} as const;
