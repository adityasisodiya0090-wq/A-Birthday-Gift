export type EnvelopeStage =
  | 'closed'
  | 'seal-react'
  | 'flap-open'
  | 'letter-emerge'
  | 'open';

export const ENVELOPE_TIMINGS = {
  SEAL_REACT_MS: 220,
  FLAP_OPEN_MS: 580,
  LETTER_EMERGE_MS: 1020,
} as const;

/**
 * Prevents repeated clicks from interrupting or breaking an in-progress open animation.
 */
export function canStartEnvelopeOpen(stage: EnvelopeStage): boolean {
  return stage === 'closed';
}

/**
 * Only allows replaying/closing once the letter is fully revealed.
 */
export function canReplayEnvelope(stage: EnvelopeStage): boolean {
  return stage === 'open';
}

/**
 * Returns whether an opening transition sequence is actively running.
 */
export function isEnvelopeTransitioning(stage: EnvelopeStage): boolean {
  return (
    stage === 'seal-react' ||
    stage === 'flap-open' ||
    stage === 'letter-emerge'
  );
}

/**
 * Returns whether the flap should be visibly folded open for the current stage.
 */
export function isEnvelopeFlapOpen(stage: EnvelopeStage): boolean {
  return (
    stage === 'flap-open' ||
    stage === 'letter-emerge' ||
    stage === 'open'
  );
}

/**
 * Returns whether the folded letter sheet has started emerging from the pocket.
 */
export function isLetterEmerging(stage: EnvelopeStage): boolean {
  return stage === 'letter-emerge' || stage === 'open';
}
