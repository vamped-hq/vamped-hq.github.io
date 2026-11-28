/** Line icons on a 24×24 grid, drawn with a stroke. The site's Icon component and the editor's block library both use them. */
export const ICONS = {
  cursor: 'm5 3 14 11-7 1-3 7Z M14 16l4 5',
  blocks: 'M3 3h7v7H3Z M14 3h7v7h-7Z M3 14h7v7H3Z M14 17h7 M17.5 13.5v7',
  file: 'M13 3H5v18h14V9Z M13 3v6h6 M8 13h8 M8 17h5',
  branch: 'M3 5a3 3 0 1 0 6 0 3 3 0 1 0-6 0 M15 5a3 3 0 1 0 6 0 3 3 0 1 0-6 0 M3 19a3 3 0 1 0 6 0 3 3 0 1 0-6 0 M6 8v8 M18 8c0 6-12 2-12 8',
  palette: 'M3 12a9 9 0 1 0 18 0 9 9 0 1 0-18 0 M7 9a1 1 0 1 0 2 0 1 1 0 1 0-2 0 M13 7a1 1 0 1 0 2 0 1 1 0 1 0-2 0 M16 12a1 1 0 1 0 2 0 1 1 0 1 0-2 0 M6 17h6v4',
  language: 'M3 5h12 M9 2v3 M5 5c0 6 6 10 9 11 M13 5c0 6-6 10-10 11 m11 5 4-11 4 11 m-6-4h4',
  star: 'm12 2 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1Z',
  moon: 'M20 15A9 9 0 0 1 9 4a9 9 0 1 0 11 11Z',
  sun: 'M8 12a4 4 0 1 0 8 0 4 4 0 1 0-8 0 M12 1v2 m0 18v2 M1 12h2 m18 0h2 M4 4l2 2 m12 12 2 2 M4 20l2-2 M18 6l2-2',
  arrow: 'M4 12h16 m-6-6 6 6-6 6',
  copy: 'M8 8h12v13H8Z M16 8V3H3v13h5',
  github: 'M9 20c-5 2-5-3-7-3 m14 5v-4c0-1-.3-2-1-2 4 0 6-2 6-6 0-2-1-3-1-3 0-1 0-3-1-4-2 0-4 2-4 2a14 14 0 0 0-6 0S7 3 5 3C4 4 4 6 4 7c0 0-1 1-1 3 0 4 2 6 6 6-.7 0-1 1-1 2v4',
  menu: 'M4 7h16 M4 12h16 M4 17h16',
  close: 'M6 6l12 12 M18 6 6 18',
  external: 'M14 4h6v6 M20 4l-9 9 M18 14v6H4V6h6',
  // Block types, for the editor's library.
  hero: 'M3 5h18v14H3Z M7 10h7 M7 13h10',
  strip: 'M3 9h18v6H3Z M6 12h2 M11 12h2 M16 12h2',
  grid: 'M3 3h7v7H3Z M14 3h7v7h-7Z M3 14h7v7H3Z M14 14h7v7h-7Z',
  steps: 'M4 6h4v4H4Z M10 8h4 M16 6h4v4h-4Z M4 16h16',
  compare: 'M3 4h18v16H3Z M12 4v16 M7 12h2 M15 12h2',
  callout: 'M3 6h18v12H3Z M8 15h8 M10 10h4',
  faq: 'M9 9a3 3 0 1 1 4 2.8c-.6.3-1 1-1 1.7V15 M12 18v.5',
} as const;
export type IconName = keyof typeof ICONS;
