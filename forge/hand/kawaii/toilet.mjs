// forge/hand/kawaii/toilet.mjs: a friendly toilet from the front: tank with a gold button, open seat, blue water and a smiling bowl
// Painted back to front; overlaps are already cut away, so the translucent pastels never show a line through.
const NODES = [
  ['path', {d: 'M15.84 17.87c-.27 .13-.56 .31-.85 .4l-.95 .3-1.02 .18-1.02 .05-1.02-.05-1.02-.18-.95-.3c-.29-.09-.58-.27-.85-.4l-.58 3.01c-.14 .75 .5 1.32 1.22 1.32h6.63c.34-.02 .81-.39 .93-.7 .05-.13 .1-.27 .08-.4l-.6-3.23z', fill: 'var(--with-kawaii-fill-5, #8FD3FF)', 'fill-opacity': 0.36, 'fill-rule': 'evenodd', stroke: 'none', class: 'wm-a'}],
  ['path', {d: 'M8.16 17.88l-.58 3.02c-.14 .74 .52 1.3 1.22 1.3h6.45c.47 0 .95-.28 1.11-.73 .05-.13 .11-.24 .08-.39l-.6-3.2', 'stroke-width': 1.45, class: 'wm-a'}],
  ['path', {d: 'M11.3 .9c-.27 .06-.19-.03-.43 .09-.6 .29-.47 1.07-.47 1.61h3.2c0-.71 .12-1.7-.9-1.7h-1.4z', fill: 'var(--with-kawaii-fill-3, #FFB92E)', 'fill-opacity': 0.8, 'fill-rule': 'evenodd', stroke: 'none'}],
  ['path', {d: 'M10.4 2.54c0-.7-.12-1.64 .9-1.64h1.5c.25 0 .52 .17 .66 .38 .05 .08 .11 .18 .11 .28l.03 .98', 'stroke-width': 1.15, class: 'wm-k'}],
  ['path', {d: 'M18.5 8.77c-.92-.39-1.92-.74-2.92-.87l-1.71-.22-1.87-.08-1.87 .08-1.71 .22c-1 .13-2 .48-2.92 .87l-.57-5.21c-.06-.58 .57-.96 1.07-.96h12.16c.13 .01 .27 .06 .4 .12 .35 .17 .55 .61 .51 .99l-.57 5.06z', fill: 'var(--with-kawaii-fill-5, #8FD3FF)', 'fill-opacity': 0.36, 'fill-rule': 'evenodd', stroke: 'none'}],
  ['path', {d: 'M5.49 8.72l-.56-4.98c-.07-.67 .42-1.14 1.07-1.14h12c.42 0 .82 .19 .98 .59 .05 .12 .11 .27 .09 .4l-.56 5.13', 'stroke-width': 1.5, class: 'wm-k'}],
  ['path', {d: 'M16.45 13.12l-1.05 .21-1.04 .14-1.2 .1-1.16 .03-1.16-.03-1.2-.1-1.04-.14-1.05-.21-.95-.26c-.77-.21-1.47-.61-2.12-1.06 .32 1.97 .92 3.76 2.42 5.15 2.86 2.65 8.07 2.45 10.66-.47 1.18-1.34 1.68-2.95 1.96-4.68-.65 .45-1.35 .85-2.12 1.06l-.95 .26z', fill: 'var(--with-kawaii-fill-5, #C4D4EC)', 'fill-opacity': 0.32, 'fill-rule': 'evenodd', stroke: 'none'}],
  ['path', {d: 'M4.49 11.82c.28 1.74 .76 3.31 1.95 4.66 .59 .66 1.32 1.21 2.13 1.6 2.64 1.26 6.35 .89 8.53-1.13 1.03-.95 1.73-2.25 2.11-3.6 .14-.5 .22-1.01 .3-1.53', 'stroke-width': 1.5, class: 'wm-k'}],
  ['path', {d: 'M3.8 10.6C3.8 8.94 7.47 7.6 12 7.6C16.53 7.6 20.2 8.94 20.2 10.6C20.2 12.26 16.53 13.6 12 13.6C7.47 13.6 3.8 12.26 3.8 10.6ZM6.6 10.7C6.6 9.93 9.02 9.3 12 9.3C14.98 9.3 17.4 9.93 17.4 10.7C17.4 11.47 14.98 12.1 12 12.1C9.02 12.1 6.6 11.47 6.6 10.7Z', fill: 'var(--with-kawaii-fill-5, #C4D4EC)', 'fill-opacity': 0.32, 'fill-rule': 'evenodd', stroke: 'none'}],
  ['path', {d: 'M3.8 10.6C3.8 8.94 7.47 7.6 12 7.6C16.53 7.6 20.2 8.94 20.2 10.6C20.2 12.26 16.53 13.6 12 13.6C7.47 13.6 3.8 12.26 3.8 10.6Z', 'stroke-width': 1.45, class: 'wm-k'}],
  ['path', {d: 'M6.6 10.7C6.6 9.93 9.02 9.3 12 9.3C14.98 9.3 17.4 9.93 17.4 10.7C17.4 11.47 14.98 12.1 12 12.1C9.02 12.1 6.6 11.47 6.6 10.7Z', fill: 'var(--with-kawaii-fill-5, #5AB4FF)', 'fill-opacity': 0.55, 'stroke-width': 1, class: 'wm-k'}],
  ['path', {d: 'M7.2 4.6H9', stroke: 'var(--with-kawaii-shine, #FFFFFF)', 'stroke-width': 0.85, 'stroke-opacity': 0.9, class: 'wm-shine'}],
  ['path', {d: 'M8.25 16C8.25 15.78 8.54 15.6 8.9 15.6C9.26 15.6 9.55 15.78 9.55 16C9.55 16.22 9.26 16.4 8.9 16.4C8.54 16.4 8.25 16.22 8.25 16ZM14.45 16C14.45 15.78 14.74 15.6 15.1 15.6C15.46 15.6 15.75 15.78 15.75 16C15.75 16.22 15.46 16.4 15.1 16.4C14.74 16.4 14.45 16.22 14.45 16Z', fill: 'var(--with-kawaii-blush, #FF6F9C)', 'fill-opacity': 0.5, stroke: 'none'}],
  ['path', {d: 'M11.48 15.78Q12 16.42 12.52 15.78', stroke: 'var(--with-kawaii-face, currentColor)', 'stroke-width': 0.62}],
  ['path', {d: 'M9.28 15.3C9.28 14.9 9.6 14.58 10 14.58C10.4 14.58 10.72 14.9 10.72 15.3C10.72 15.7 10.4 16.02 10 16.02C9.6 16.02 9.28 15.7 9.28 15.3ZM13.28 15.3C13.28 14.9 13.6 14.58 14 14.58C14.4 14.58 14.72 14.9 14.72 15.3C14.72 15.7 14.4 16.02 14 16.02C13.6 16.02 13.28 15.7 13.28 15.3Z', fill: 'var(--with-kawaii-face, currentColor)', stroke: 'none'}],
  ['path', {d: 'M9.53 15.05C9.53 14.91 9.64 14.8 9.78 14.8C9.92 14.8 10.04 14.91 10.04 15.05C10.04 15.19 9.92 15.3 9.78 15.3C9.64 15.3 9.53 15.19 9.53 15.05ZM13.53 15.05C13.53 14.91 13.64 14.8 13.78 14.8C13.92 14.8 14.04 14.91 14.04 15.05C14.04 15.19 13.92 15.3 13.78 15.3C13.64 15.3 13.53 15.19 13.53 15.05Z', fill: 'var(--with-kawaii-shine, #FFFFFF)', stroke: 'none', class: 'wm-shine'}],
]
export default function render() {
  return NODES.map(([tag, attrs]) => [tag, { ...attrs }])
}
