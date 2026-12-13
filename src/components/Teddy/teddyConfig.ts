export type TeddyState =
  | 'idle'
  | 'happy'
  | 'waving'
  | 'love'
  | 'sitting'
  | 'letter'
  | 'celebration'
  | 'balloons'
  | 'flowers';

export type TeddyExpression =
  | 'calm'
  | 'smiling'
  | 'bright'
  | 'gentle'
  | 'excited'
  | 'oops';

export type TeddySize = 'sm' | 'md' | 'lg' | 'xl';

export interface TeddyBehaviorProfile {
  state: TeddyState;
  defaultExpression: TeddyExpression;
  canBlink: boolean;
  hasBounce: boolean;
  hasHeadTilt: boolean;
  hasBreathing: boolean;
  viewBox: string;
}

/**
 * Unified, single-source-of-truth behavior profiles for every reusable Teddy state.
 * Preserves one consistent character anatomy while configuring pose, expression, and motion.
 */
export const TEDDY_PROFILES: Record<TeddyState, TeddyBehaviorProfile> = {
  idle: {
    state: 'idle',
    defaultExpression: 'calm',
    canBlink: true,
    hasBounce: false,
    hasHeadTilt: true,
    hasBreathing: true,
    viewBox: '0 0 220 225',
  },
  happy: {
    state: 'happy',
    defaultExpression: 'bright',
    canBlink: true,
    hasBounce: true,
    hasHeadTilt: false,
    hasBreathing: false,
    viewBox: '0 0 220 225',
  },
  waving: {
    state: 'waving',
    defaultExpression: 'smiling',
    canBlink: true,
    hasBounce: false,
    hasHeadTilt: true,
    hasBreathing: true,
    viewBox: '0 0 220 225',
  },
  love: {
    state: 'love',
    defaultExpression: 'smiling',
    canBlink: true,
    hasBounce: false,
    hasHeadTilt: true,
    hasBreathing: true,
    viewBox: '0 0 220 225',
  },
  sitting: {
    state: 'sitting',
    defaultExpression: 'calm',
    canBlink: true,
    hasBounce: false,
    hasHeadTilt: true,
    hasBreathing: true,
    viewBox: '0 0 220 225',
  },
  letter: {
    state: 'letter',
    defaultExpression: 'smiling',
    canBlink: true,
    hasBounce: false,
    hasHeadTilt: true,
    hasBreathing: true,
    viewBox: '0 0 220 225',
  },
  celebration: {
    state: 'celebration',
    defaultExpression: 'excited',
    canBlink: false,
    hasBounce: true,
    hasHeadTilt: false,
    hasBreathing: false,
    viewBox: '0 0 220 225',
  },
  balloons: {
    state: 'balloons',
    defaultExpression: 'bright',
    canBlink: true,
    hasBounce: false,
    hasHeadTilt: true,
    hasBreathing: true,
    viewBox: '0 -76 236 301',
  },
  flowers: {
    state: 'flowers',
    defaultExpression: 'gentle',
    canBlink: true,
    hasBounce: false,
    hasHeadTilt: true,
    hasBreathing: true,
    viewBox: '-12 0 244 232',
  },
};

export interface ResolvedTeddyBehavior {
  state: TeddyState;
  expression: TeddyExpression;
  canBlink: boolean;
  hasBounce: boolean;
  hasHeadTilt: boolean;
  hasBreathing: boolean;
  viewBox: string;
}

/**
 * Resolves the effective expression and motion flags for a given Teddy state
 * and optional expression override.
 */
export function resolveTeddyBehavior(
  state: TeddyState,
  expressionOverride?: TeddyExpression
): ResolvedTeddyBehavior {
  const profile = TEDDY_PROFILES[state];
  const expression = expressionOverride ?? profile.defaultExpression;
  const eyesAreOpen = expression !== 'excited' && expression !== 'gentle';

  return {
    state: profile.state,
    expression,
    canBlink: profile.canBlink && eyesAreOpen,
    hasBounce: profile.hasBounce && expression !== 'oops',
    hasHeadTilt: profile.hasHeadTilt && expression !== 'oops',
    hasBreathing: profile.hasBreathing,
    viewBox: profile.viewBox,
  };
}
