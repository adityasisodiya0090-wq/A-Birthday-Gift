export type AtmosphereScene =
  | 'pin'
  | 'slide-1'
  | 'slide-2'
  | 'slide-3'
  | 'slide-4'
  | 'slide-5'
  | 'slide-6'
  | 'slide-7'
  | 'slide-8';

export type DecorationKind =
  | 'heart'
  | 'sparkle'
  | 'bow'
  | 'flower'
  | 'cloud'
  | 'balloon';

export type BalloonTone = 'blush' | 'lavender' | 'peach';

export interface FloatingDecorationItem {
  id: string;
  kind: DecorationKind;
  /** CSS percentage position kept to peripheral margins so central content stays unobstructed */
  top: string;
  left?: string;
  right?: string;
  size: 'sm' | 'md' | 'lg';
  rotate?: number;
  delaySec?: number;
  depth: 1 | 2;
  /** Hide on narrow mobile screens if needed to preserve clean negative space */
  desktopOnly?: boolean;
  tone?: BalloonTone;
}

export interface SceneAtmosphere {
  scene: AtmosphereScene;
  orbColors: readonly [string, string, string];
  decorations: readonly FloatingDecorationItem[];
  hasAmbientConfetti: boolean;
}

/**
 * Shared motion tokens keeping transitions cohesive across the entire birthday world.
 */
export const MOTION_LANGUAGE = {
  EASE_DREAMY: [0.22, 1, 0.36, 1] as const,
  SLIDE_ENTER_DURATION: 0.36,
  SLIDE_EXIT_DURATION: 0.22,
  MICRO_DURATION: 0.18,
  PARALLAX_MAX_PX: 12,
} as const;

export const SCENE_ATMOSPHERES: Record<AtmosphereScene, SceneAtmosphere> = {
  pin: {
    scene: 'pin',
    orbColors: [
      'rgba(248, 200, 216, 0.50)',
      'rgba(234, 226, 255, 0.52)',
      'rgba(255, 220, 203, 0.45)',
    ],
    hasAmbientConfetti: false,
    decorations: [
      { id: 'pin-bow-1', kind: 'bow', top: '7%', left: '5%', size: 'md', rotate: -8, delaySec: 0, depth: 1 },
      { id: 'pin-heart-1', kind: 'heart', top: '16%', left: '12%', size: 'sm', rotate: -10, delaySec: 0.9, depth: 2, desktopOnly: true },
      { id: 'pin-sparkle-1', kind: 'sparkle', top: '12%', right: '11%', size: 'md', delaySec: 0.4, depth: 2 },
      { id: 'pin-heart-2', kind: 'heart', top: '26%', right: '6%', size: 'md', rotate: 12, delaySec: 1.5, depth: 1 },
      { id: 'pin-sparkle-2', kind: 'sparkle', top: '74%', left: '7%', size: 'sm', delaySec: 1.1, depth: 2, desktopOnly: true },
      { id: 'pin-flower-1', kind: 'flower', top: '83%', left: '6%', size: 'md', delaySec: 0.6, depth: 1, desktopOnly: true },
      { id: 'pin-bow-2', kind: 'bow', top: '82%', right: '7%', size: 'md', rotate: 7, delaySec: 1.8, depth: 1, desktopOnly: true },
      { id: 'pin-heart-3', kind: 'heart', top: '65%', right: '4%', size: 'sm', rotate: -6, delaySec: 2.2, depth: 2, desktopOnly: true },
    ],
  },

  'slide-1': {
    scene: 'slide-1',
    orbColors: [
      'rgba(255, 229, 236, 0.58)',
      'rgba(255, 220, 203, 0.46)',
      'rgba(234, 226, 255, 0.46)',
    ],
    hasAmbientConfetti: false,
    decorations: [
      { id: 's1-bow-1', kind: 'bow', top: '8%', left: '4%', size: 'md', rotate: -10, delaySec: 0, depth: 1 },
      { id: 's1-cloud-1', kind: 'cloud', top: '9%', right: '5%', size: 'md', delaySec: 0.5, depth: 1 },
      { id: 's1-sparkle-1', kind: 'sparkle', top: '24%', left: '8%', size: 'sm', delaySec: 0.8, depth: 2, desktopOnly: true },
      { id: 's1-heart-1', kind: 'heart', top: '34%', right: '6%', size: 'sm', rotate: 10, delaySec: 1.2, depth: 2, desktopOnly: true },
      { id: 's1-flower-1', kind: 'flower', top: '78%', left: '4%', size: 'md', delaySec: 0.3, depth: 1, desktopOnly: true },
      { id: 's1-heart-2', kind: 'heart', top: '80%', right: '6%', size: 'md', rotate: -8, delaySec: 1.6, depth: 2, desktopOnly: true },
      { id: 's1-sparkle-2', kind: 'sparkle', top: '66%', right: '9%', size: 'sm', delaySec: 2.0, depth: 1, desktopOnly: true },
    ],
  },

  'slide-2': {
    scene: 'slide-2',
    orbColors: [
      'rgba(255, 220, 203, 0.56)',
      'rgba(248, 200, 216, 0.50)',
      'rgba(234, 226, 255, 0.42)',
    ],
    hasAmbientConfetti: true,
    decorations: [
      { id: 's2-balloon-1', kind: 'balloon', top: '12%', left: '3%', size: 'md', tone: 'blush', delaySec: 0.2, depth: 1, desktopOnly: true },
      { id: 's2-sparkle-1', kind: 'sparkle', top: '10%', left: '12%', size: 'md', delaySec: 0.6, depth: 2 },
      { id: 's2-balloon-2', kind: 'balloon', top: '14%', right: '4%', size: 'sm', tone: 'peach', delaySec: 1.1, depth: 1, desktopOnly: true },
      { id: 's2-sparkle-2', kind: 'sparkle', top: '28%', right: '9%', size: 'sm', delaySec: 1.4, depth: 2 },
      { id: 's2-bow-1', kind: 'bow', top: '78%', left: '5%', size: 'sm', rotate: -6, delaySec: 0.9, depth: 1, desktopOnly: true },
      { id: 's2-sparkle-3', kind: 'sparkle', top: '82%', right: '7%', size: 'md', delaySec: 1.8, depth: 2, desktopOnly: true },
    ],
  },

  'slide-3': {
    scene: 'slide-3',
    orbColors: [
      'rgba(248, 200, 216, 0.52)',
      'rgba(255, 220, 203, 0.50)',
      'rgba(255, 229, 236, 0.55)',
    ],
    hasAmbientConfetti: false,
    decorations: [
      { id: 's3-heart-1', kind: 'heart', top: '11%', left: '5%', size: 'md', rotate: -12, delaySec: 0, depth: 1 },
      { id: 's3-heart-2', kind: 'heart', top: '25%', left: '9%', size: 'sm', rotate: 8, delaySec: 1.2, depth: 2, desktopOnly: true },
      { id: 's3-bow-1', kind: 'bow', top: '9%', right: '6%', size: 'md', rotate: 8, delaySec: 0.4, depth: 1 },
      { id: 's3-heart-3', kind: 'heart', top: '34%', right: '5%', size: 'md', rotate: -9, delaySec: 0.8, depth: 2, desktopOnly: true },
      { id: 's3-heart-4', kind: 'heart', top: '78%', left: '6%', size: 'sm', rotate: 11, delaySec: 1.7, depth: 2, desktopOnly: true },
      { id: 's3-sparkle-1', kind: 'sparkle', top: '81%', right: '7%', size: 'sm', delaySec: 1.0, depth: 1, desktopOnly: true },
    ],
  },

  'slide-4': {
    scene: 'slide-4',
    orbColors: [
      'rgba(234, 226, 255, 0.56)',
      'rgba(255, 229, 236, 0.50)',
      'rgba(255, 220, 203, 0.40)',
    ],
    hasAmbientConfetti: false,
    decorations: [
      { id: 's4-flower-1', kind: 'flower', top: '10%', left: '5%', size: 'lg', delaySec: 0.2, depth: 1 },
      { id: 's4-sparkle-1', kind: 'sparkle', top: '24%', left: '10%', size: 'sm', delaySec: 1.0, depth: 2, desktopOnly: true },
      { id: 's4-flower-2', kind: 'flower', top: '12%', right: '6%', size: 'md', delaySec: 0.9, depth: 1 },
      { id: 's4-bow-1', kind: 'bow', top: '76%', left: '5%', size: 'sm', rotate: -7, delaySec: 1.4, depth: 2, desktopOnly: true },
      { id: 's4-flower-3', kind: 'flower', top: '79%', right: '5%', size: 'lg', delaySec: 0.5, depth: 1, desktopOnly: true },
      { id: 's4-sparkle-2', kind: 'sparkle', top: '58%', right: '8%', size: 'sm', delaySec: 1.8, depth: 2, desktopOnly: true },
    ],
  },

  'slide-5': {
    scene: 'slide-5',
    orbColors: [
      'rgba(234, 226, 255, 0.54)',
      'rgba(248, 200, 216, 0.48)',
      'rgba(255, 244, 232, 0.65)',
    ],
    hasAmbientConfetti: false,
    decorations: [
      { id: 's5-sparkle-1', kind: 'sparkle', top: '10%', left: '6%', size: 'md', delaySec: 0.1, depth: 2 },
      { id: 's5-heart-1', kind: 'heart', top: '24%', left: '5%', size: 'sm', rotate: -10, delaySec: 1.3, depth: 1, desktopOnly: true },
      { id: 's5-sparkle-2', kind: 'sparkle', top: '12%', right: '7%', size: 'md', delaySec: 0.7, depth: 2 },
      { id: 's5-bow-1', kind: 'bow', top: '32%', right: '4%', size: 'sm', rotate: 10, delaySec: 1.5, depth: 1, desktopOnly: true },
      { id: 's5-sparkle-3', kind: 'sparkle', top: '76%', left: '7%', size: 'sm', delaySec: 1.9, depth: 2, desktopOnly: true },
      { id: 's5-heart-2', kind: 'heart', top: '80%', right: '6%', size: 'md', rotate: 9, delaySec: 0.8, depth: 1, desktopOnly: true },
    ],
  },

  'slide-6': {
    scene: 'slide-6',
    orbColors: [
      'rgba(234, 226, 255, 0.58)',
      'rgba(255, 229, 236, 0.48)',
      'rgba(255, 246, 236, 0.62)',
    ],
    hasAmbientConfetti: false,
    decorations: [
      { id: 's6-cloud-1', kind: 'cloud', top: '10%', left: '4%', size: 'md', delaySec: 0, depth: 1 },
      { id: 's6-heart-1', kind: 'heart', top: '28%', left: '7%', size: 'md', rotate: -6, delaySec: 1.1, depth: 2, desktopOnly: true },
      { id: 's6-heart-2', kind: 'heart', top: '14%', right: '7%', size: 'sm', rotate: 8, delaySec: 0.6, depth: 2 },
      { id: 's6-cloud-2', kind: 'cloud', top: '74%', right: '4%', size: 'md', delaySec: 1.8, depth: 1, desktopOnly: true },
      { id: 's6-heart-3', kind: 'heart', top: '80%', left: '6%', size: 'sm', rotate: 7, delaySec: 1.5, depth: 1, desktopOnly: true },
      { id: 's6-sparkle-1', kind: 'sparkle', top: '54%', right: '7%', size: 'sm', delaySec: 2.1, depth: 2, desktopOnly: true },
    ],
  },

  'slide-7': {
    scene: 'slide-7',
    orbColors: [
      'rgba(234, 226, 255, 0.56)',
      'rgba(255, 220, 203, 0.48)',
      'rgba(255, 229, 236, 0.52)',
    ],
    hasAmbientConfetti: false,
    decorations: [
      { id: 's7-cloud-1', kind: 'cloud', top: '8%', left: '4%', size: 'lg', delaySec: 0.2, depth: 1 },
      { id: 's7-sparkle-1', kind: 'sparkle', top: '18%', left: '12%', size: 'md', delaySec: 0.7, depth: 2, desktopOnly: true },
      { id: 's7-cloud-2', kind: 'cloud', top: '10%', right: '5%', size: 'md', delaySec: 1.4, depth: 1 },
      { id: 's7-sparkle-2', kind: 'sparkle', top: '28%', right: '8%', size: 'sm', delaySec: 1.8, depth: 2 },
      { id: 's7-flower-1', kind: 'flower', top: '79%', left: '5%', size: 'md', delaySec: 0.4, depth: 1, desktopOnly: true },
      { id: 's7-flower-2', kind: 'flower', top: '80%', right: '5%', size: 'lg', delaySec: 1.1, depth: 1, desktopOnly: true },
      { id: 's7-sparkle-3', kind: 'sparkle', top: '62%', left: '4%', size: 'sm', delaySec: 2.2, depth: 2, desktopOnly: true },
    ],
  },

  'slide-8': {
    scene: 'slide-8',
    orbColors: [
      'rgba(248, 200, 216, 0.56)',
      'rgba(255, 220, 203, 0.54)',
      'rgba(234, 226, 255, 0.52)',
    ],
    hasAmbientConfetti: true,
    decorations: [
      { id: 's8-balloon-1', kind: 'balloon', top: '10%', left: '3%', size: 'lg', tone: 'blush', delaySec: 0, depth: 1, desktopOnly: true },
      { id: 's8-balloon-2', kind: 'balloon', top: '14%', right: '3%', size: 'lg', tone: 'lavender', delaySec: 0.9, depth: 1, desktopOnly: true },
      { id: 's8-sparkle-1', kind: 'sparkle', top: '9%', left: '13%', size: 'md', delaySec: 0.4, depth: 2 },
      { id: 's8-heart-1', kind: 'heart', top: '28%', right: '9%', size: 'sm', rotate: 10, delaySec: 1.3, depth: 2, desktopOnly: true },
      { id: 's8-balloon-3', kind: 'balloon', top: '66%', left: '4%', size: 'sm', tone: 'peach', delaySec: 1.6, depth: 2, desktopOnly: true },
      { id: 's8-bow-1', kind: 'bow', top: '79%', right: '6%', size: 'md', rotate: 8, delaySec: 0.7, depth: 1, desktopOnly: true },
      { id: 's8-sparkle-2', kind: 'sparkle', top: '70%', right: '8%', size: 'sm', delaySec: 2.0, depth: 2, desktopOnly: true },
    ],
  },
};

export function getSceneForSlide(slideIndex: number): AtmosphereScene {
  const clamped = Math.min(Math.max(0, slideIndex), 7);
  return `slide-${clamped + 1}` as AtmosphereScene;
}

export function getSceneAtmosphere(scene: AtmosphereScene): SceneAtmosphere {
  return SCENE_ATMOSPHERES[scene];
}

/**
 * Computes clamped, gentle pointer parallax translation for a given depth layer.
 * `normalizedX` and `normalizedY` are expected in [-1, 1].
 */
export function computeParallaxOffset(
  normalizedX: number,
  normalizedY: number,
  depth: 1 | 2,
  enabled: boolean,
  maxPx: number = MOTION_LANGUAGE.PARALLAX_MAX_PX
): { x: number; y: number } {
  if (!enabled) {
    return { x: 0, y: 0 };
  }
  const clampedX = Math.max(-1, Math.min(1, normalizedX));
  const clampedY = Math.max(-1, Math.min(1, normalizedY));
  const factor = depth === 2 ? 1 : 0.5;
  return {
    x: Number((clampedX * maxPx * factor).toFixed(2)),
    y: Number((clampedY * maxPx * factor).toFixed(2)),
  };
}
