export type SiteImageSlot = 'pin' | 'friendship' | 'appreciation' | 'finale';

export const SITE_IMAGE_STORAGE_KEYS: Record<SiteImageSlot, string> = {
  pin: 'birthday-world-pin-screen-image',
  friendship: 'birthday-world-friendship-image',
  appreciation: 'birthday-world-appreciation-image',
  finale: 'birthday-world-keepsake-photo',
};

let rawBundledModules: Record<string, string> = {};
try {
  rawBundledModules = import.meta.glob<string>(
    '../assets/photos/*.{jpg,jpeg,png,webp,avif,gif,JPG,JPEG,PNG,WEBP,AVIF,GIF}',
    { eager: true, import: 'default' }
  );
} catch {
  // Node/test environments without Vite's compile-time glob transform
  rawBundledModules = {};
}

export function matchBundledImageSlot(
  modules: Readonly<Record<string, string>>,
  slot: SiteImageSlot
): string | null {
  const matcher = new RegExp(`/${slot}\\.[^/.]+$`, 'i');
  for (const [assetPath, resolvedUrl] of Object.entries(modules)) {
    if (matcher.test(assetPath) && typeof resolvedUrl === 'string' && resolvedUrl.trim().length > 0) {
      return resolvedUrl.trim();
    }
  }
  return null;
}

export const BUNDLED_SITE_IMAGES: Record<SiteImageSlot, string | null> = {
  pin: matchBundledImageSlot(rawBundledModules, 'pin'),
  friendship: matchBundledImageSlot(rawBundledModules, 'friendship'),
  appreciation: matchBundledImageSlot(rawBundledModules, 'appreciation'),
  finale: matchBundledImageSlot(rawBundledModules, 'finale'),
};

export function readStoredSiteImage(slot: SiteImageSlot): string | null {
  if (typeof window === 'undefined') return null;
  try {
    const stored = window.localStorage.getItem(SITE_IMAGE_STORAGE_KEYS[slot]);
    return stored && stored.trim().length > 0 ? stored.trim() : null;
  } catch {
    return null;
  }
}

/**
 * Resolves a permanent photo slot for the app:
 * 1. Bundled static asset from `src/assets/photos/<slot>.<ext>` (portable across devices & ZIP exports)
 * 2. Browser `localStorage` fallback (preserves previously saved preview images)
 */
export function resolveSiteImage(slot: SiteImageSlot): string | null {
  return BUNDLED_SITE_IMAGES[slot] ?? readStoredSiteImage(slot);
}
