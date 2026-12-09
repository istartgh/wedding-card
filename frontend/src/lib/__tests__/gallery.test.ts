import { describe, it, expect } from 'vitest';
import { buildGallery, groupGallery } from '../gallery';

const G = '../assets/gallery/';

describe('buildGallery', () => {
  it('sorts numerically, so 2 comes before 10', () => {
    const photos = buildGallery({
      [`${G}10.jpg`]: '/u10.jpg',
      [`${G}2.jpg`]: '/u2.jpg',
      [`${G}1.jpg`]: '/u1.jpg',
    });

    expect(photos.map((photo) => photo.path)).toEqual([
      '1.jpg',
      '2.jpg',
      '10.jpg',
    ]);
  });

  it('derives the category from sub-folders and strips the extension', () => {
    const photos = buildGallery({
      [`${G}01.jpg`]: '/root.jpg',
      [`${G}travel/02.png`]: '/travel.jpg',
      [`${G}travel/night/03.jpg`]: '/night.jpg',
    });

    expect(photos.map(({ path, name, category }) => ({ path, name, category })))
      .toEqual([
        { path: '01.jpg', name: '01', category: '' },
        { path: 'travel/02.png', name: '02', category: 'travel' },
        { path: 'travel/night/03.jpg', name: '03', category: 'travel/night' },
      ]);
  });

  it('looks captions up by relative path and by bare name', () => {
    const photos = buildGallery(
      {
        [`${G}01.jpg`]: '/a.jpg',
        [`${G}travel/02.jpg`]: '/b.jpg',
        [`${G}travel/03.jpg`]: '/c.jpg',
      },
      {
        '01': 'by name',
        'travel/02': 'by path',
        'missing': 'never used',
      },
    );

    expect(photos.map((photo) => photo.caption)).toEqual([
      'by name',
      'by path',
      undefined,
    ]);
  });

  it('keeps working when the path has no gallery marker', () => {
    const photos = buildGallery({ 'odd/photo.jpg': '/x.jpg' });

    expect(photos).toHaveLength(1);
    expect(photos[0].path).toBe('odd/photo.jpg');
    expect(photos[0].category).toBe('odd');
  });

  it('returns an empty list for an empty folder', () => {
    expect(buildGallery({})).toEqual([]);
  });
});

describe('groupGallery', () => {
  it('groups by category, keeping the order of first appearance', () => {
    const photos = buildGallery({
      [`${G}a/1.jpg`]: '/1.jpg',
      [`${G}b/1.jpg`]: '/2.jpg',
      [`${G}a/2.jpg`]: '/3.jpg',
    });

    expect(
      groupGallery(photos).map((group) => ({
        category: group.category,
        paths: group.photos.map((photo) => photo.path),
      })),
    ).toEqual([
      { category: 'a', paths: ['a/1.jpg', 'a/2.jpg'] },
      { category: 'b', paths: ['b/1.jpg'] },
    ]);
  });

  it('merges root photos that are split by a sub-folder in sort order', () => {
    // Alphabetically: a.jpg, b/1.jpg, c.jpg — but both root photos belong
    // to the same '' group.
    const photos = buildGallery({
      [`${G}a.jpg`]: '/a.jpg',
      [`${G}b/1.jpg`]: '/b.jpg',
      [`${G}c.jpg`]: '/c.jpg',
    });

    const groups = groupGallery(photos);

    expect(groups.map((group) => group.category)).toEqual(['', 'b']);
    expect(groups[0].photos.map((photo) => photo.path)).toEqual([
      'a.jpg',
      'c.jpg',
    ]);
  });
});
