export type EntryStyle = 'stardew' | 'minimal' | 'traditional' | 'cinematic';

/**
 * Which design the landing page (`/`) uses.
 * Append `?v=<style>` to the URL to preview any of them without editing code.
 */
export const ENTRY_STYLE: EntryStyle = 'minimal';

export const ENTRY_STYLES: EntryStyle[] = [
  'stardew',
  'minimal',
  'traditional',
  'cinematic',
];
