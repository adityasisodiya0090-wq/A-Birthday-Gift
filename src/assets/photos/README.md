# Permanent Birthday Photos (`src/assets/photos/`)

Place your four personal photos in this folder using these exact base filenames (`.jpg`, `.jpeg`, `.png`, `.webp`, `.avif`, or `.gif` all work automatically):

1. `pin.<ext>` — Lock screen photo (`PinScreen`)
2. `friendship.<ext>` — Friendship keepsake card (`FriendshipSlide`)
3. `appreciation.<ext>` — Appreciation portrait card (`AppreciationSlide`)
4. `finale.<ext>` — Grand Finale Polaroid centerpiece (`ScrapbookPhotoFrame`)

Vite automatically imports and bundles every image placed here via `src/data/siteImages.ts`, so exported ZIP builds include all images cleanly with proper hashed asset references.
