/** Marks rendered HTML for the visual editor. Emits nothing outside its preview, so the published HTML stays clean. */
export const fieldAttrs =
  (locals: App.Locals | undefined) =>
  (path: string): Record<string, string> =>
    locals?.visualEditing ? { 'data-ve-field': path } : {};
