import { buildGallery } from '../lib/gallery';
import { GALLERY_CAPTIONS } from '../config/gallery';

// Every image under `src/assets/gallery/` is picked up at build time.
const files = import.meta.glob(
  '../assets/gallery/**/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP,AVIF}',
  { eager: true, query: '?url', import: 'default' },
) as Record<string, string>;

/** Wedding photos sorted for display, shared by the album and its entry page. */
export const galleryPhotos = buildGallery(files, GALLERY_CAPTIONS);

/** Cover image for the cinematic entry page: first album photo, if any. */
export const galleryCover = galleryPhotos[0]?.src ?? '';
