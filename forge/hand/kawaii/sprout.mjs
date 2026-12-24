// forge/hand/kawaii/sprout.mjs: two fresh leaves on a stem growing from a smiling terracotta pot
// Painted back to front; overlaps are already cut away, so the translucent pastels never show a line through.
const NODES = [
  ['path', {d: 'M11.99 12.76l-.04-1.3-.08-1.15-.11-1.02c-.04-.3-.11-.6-.16-.89', 'stroke-width': 1.6, class: 'wm-k'}],
  ['path', {d: 'M11.8 10C6.8 10.4 3.4 7.6 3 3C8 2.6 11.6 5.2 11.8 10Z', fill: 'var(--with-kawaii-fill-4, #35B96B)', 'fill-opacity': 0.66, 'stroke-width': 1.5, class: 'wm-k'}],
  ['path', {d: 'M12 8.6C12.2 4.4 15.6 1.8 20.8 2C20.8 6.6 17.2 9.4 12 8.6Z', fill: 'var(--with-kawaii-fill-4, #9ADB4B)', 'fill-opacity': 0.62, 'stroke-width': 1.5, class: 'wm-k'}],
  ['path', {d: 'M9.6 8.2L6.6 5.6M14.6 6.6L17.6 4.4', 'stroke-width': 1, class: 'wm-k'}],
  ['path', {d: 'M5.78 16.2l1.04 4.48c.21 .93 1.05 1.52 1.98 1.52h6.48c.73 0 1.66-.55 1.84-1.3l1.1-4.7h-12.44z', fill: 'var(--with-kawaii-fill-2, #FF9A66)', 'fill-opacity': 0.66, 'fill-rule': 'evenodd', stroke: 'none', class: 'wm-a'}],
  ['path', {d: 'M18.21 16.22l-1.03 4.48c-.21 .91-1.07 1.5-1.98 1.5h-6.5c-.72 0-1.65-.57-1.82-1.32l-1.09-4.66', 'stroke-width': 1.5, class: 'wm-a'}],
  ['path', {d: 'M4.4 14C4.4 13.28 4.88 12.8 5.6 12.8L18.4 12.8C19.12 12.8 19.6 13.28 19.6 14L19.6 15C19.6 15.72 19.12 16.2 18.4 16.2L5.6 16.2C4.88 16.2 4.4 15.72 4.4 15Z', fill: 'var(--with-kawaii-fill-2, #FF9A66)', 'fill-opacity': 0.66, 'stroke-width': 1.45, class: 'wm-a'}],
  ['path', {d: 'M6.6 14.4H8.4', stroke: 'var(--with-kawaii-shine, #FFFFFF)', 'stroke-width': 0.75, 'stroke-opacity': 0.9, class: 'wm-a'}],
  ['path', {d: 'M7.75 19.25C7.75 18.99 8.09 18.79 8.5 18.79C8.91 18.79 9.25 18.99 9.25 19.25C9.25 19.51 8.91 19.72 8.5 19.72C8.09 19.72 7.75 19.51 7.75 19.25ZM14.75 19.25C14.75 18.99 15.09 18.79 15.5 18.79C15.91 18.79 16.25 18.99 16.25 19.25C16.25 19.51 15.91 19.72 15.5 19.72C15.09 19.72 14.75 19.51 14.75 19.25Z', fill: 'var(--with-kawaii-blush, #FF6F9C)', 'fill-opacity': 0.5, stroke: 'none'}],
  ['path', {d: 'M11.38 19.03Q12 19.77 12.62 19.03', stroke: 'var(--with-kawaii-face, currentColor)', 'stroke-width': 0.62}],
  ['path', {d: 'M8.92 18.4C8.92 17.97 9.27 17.62 9.7 17.62C10.13 17.62 10.48 17.97 10.48 18.4C10.48 18.83 10.13 19.18 9.7 19.18C9.27 19.18 8.92 18.83 8.92 18.4ZM13.52 18.4C13.52 17.97 13.87 17.62 14.3 17.62C14.73 17.62 15.08 17.97 15.08 18.4C15.08 18.83 14.73 19.18 14.3 19.18C13.87 19.18 13.52 18.83 13.52 18.4Z', fill: 'var(--with-kawaii-face, currentColor)', stroke: 'none'}],
  ['path', {d: 'M9.19 18.13C9.19 17.98 9.32 17.85 9.47 17.85C9.62 17.85 9.74 17.98 9.74 18.13C9.74 18.28 9.62 18.4 9.47 18.4C9.32 18.4 9.19 18.28 9.19 18.13ZM13.79 18.13C13.79 17.98 13.92 17.85 14.07 17.85C14.22 17.85 14.34 17.98 14.34 18.13C14.34 18.28 14.22 18.4 14.07 18.4C13.92 18.4 13.79 18.28 13.79 18.13Z', fill: 'var(--with-kawaii-shine, #FFFFFF)', stroke: 'none', class: 'wm-shine'}],
]
export default function render() {
  return NODES.map(([tag, attrs]) => [tag, { ...attrs }])
}
