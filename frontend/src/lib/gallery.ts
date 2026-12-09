export interface GalleryPhoto {
  /** Hashed asset URL, ready for `<img :src>` */
  src: string;
  /** Path relative to the gallery folder, e.g. `travel/01.jpg` */
  path: string;
  /** File name without extension, e.g. `01` */
  name: string;
  /** Sub-folder name; empty string for photos at the gallery root */
  category: string;
  /** Optional caption coming from config */
  caption?: string;
}

/** Shape of Vite's `import.meta.glob(..., { eager: true })` result */
export type GalleryFiles = Record<string, string>;

const GALLERY_MARKER = '/gallery/';

/**
 * Turn Vite's `import.meta.glob` result into a photo list.
 *
 * Photos are ordered by path with numeric awareness, so `2.jpg` comes
 * before `10.jpg` — no zero padding required, though it never hurts.
 */
export function buildGallery(
  files: GalleryFiles,
  captions: Record<string, string> = {},
): GalleryPhoto[] {
  return Object.entries(files)
    .map(([filePath, src]) => {
      const markerIndex = filePath.lastIndexOf(GALLERY_MARKER);
      const path =
        markerIndex === -1
          ? filePath
          : filePath.slice(markerIndex + GALLERY_MARKER.length);
      const segments = path.split('/');
      const filename = segments.pop() ?? path;
      const category = segments.join('/');
      const name = filename.replace(/\.[^.]+$/, '');
      // Caption keys ignore the extension: `travel/02` or just `02`.
      const stem = path.replace(/\.[^.]+$/, '');

      return {
        src,
        path,
        name,
        category,
        caption: captions[stem] ?? captions[name],
      };
    })
    .sort((a, b) =>
      a.path.localeCompare(b.path, undefined, {
        numeric: true,
        sensitivity: 'base',
      }),
    );
}

export interface GalleryGroup {
  category: string;
  photos: GalleryPhoto[];
}

/**
 * Group photos by sub-folder, keeping the order of first appearance.
 * Photos directly in the gallery folder end up in the `''` group.
 */
export function groupGallery(photos: GalleryPhoto[]): GalleryGroup[] {
  const groups = new Map<string, GalleryPhoto[]>();
  for (const photo of photos) {
    const bucket = groups.get(photo.category);
    if (bucket) {
      bucket.push(photo);
    } else {
      groups.set(photo.category, [photo]);
    }
  }
  return Array.from(groups, ([category, groupPhotos]) => ({
    category,
    photos: groupPhotos,
  }));
}
