import test from 'node:test';
import assert from 'node:assert/strict';
import {
  canStartEnvelopeOpen,
  canReplayEnvelope,
  isEnvelopeTransitioning,
  isEnvelopeFlapOpen,
  isLetterEmerging,
  type EnvelopeStage,
} from './envelopeState.ts';

test('envelope open guard only allows starting from closed stage', () => {
  assert.equal(canStartEnvelopeOpen('closed'), true);
  assert.equal(canStartEnvelopeOpen('seal-react'), false);
  assert.equal(canStartEnvelopeOpen('flap-open'), false);
  assert.equal(canStartEnvelopeOpen('letter-emerge'), false);
  assert.equal(canStartEnvelopeOpen('open'), false);
});

test('envelope replay/close guard only allows resetting from fully open stage', () => {
  assert.equal(canReplayEnvelope('open'), true);
  assert.equal(canReplayEnvelope('closed'), false);
  assert.equal(canReplayEnvelope('seal-react'), false);
  assert.equal(canReplayEnvelope('flap-open'), false);
  assert.equal(canReplayEnvelope('letter-emerge'), false);
});

test('intermediate stages are marked transitioning and flap/letter states progress in order', () => {
  const sequence: EnvelopeStage[] = [
    'closed',
    'seal-react',
    'flap-open',
    'letter-emerge',
    'open',
  ];

  assert.equal(isEnvelopeTransitioning(sequence[0]), false);
  assert.equal(isEnvelopeTransitioning(sequence[1]), true);
  assert.equal(isEnvelopeTransitioning(sequence[2]), true);
  assert.equal(isEnvelopeTransitioning(sequence[3]), true);
  assert.equal(isEnvelopeTransitioning(sequence[4]), false);

  assert.equal(isEnvelopeFlapOpen('seal-react'), false);
  assert.equal(isEnvelopeFlapOpen('flap-open'), true);
  assert.equal(isLetterEmerging('flap-open'), false);
  assert.equal(isLetterEmerging('letter-emerge'), true);
});
