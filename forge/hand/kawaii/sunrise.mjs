// forge/hand/kawaii/sunrise.mjs: a bright sun peeking over blue waves with an arrow pointing up
// Painted back to front; overlaps are already cut away, so the translucent pastels never show a line through.
const NODES = [
  ['path', {d: 'M19.92 14.48L21.56 14.04M18.09 11.11L19.36 9.98M5.91 11.11L4.64 9.98M4.08 14.48L2.44 14.04', 'stroke-width': 1.5, class: 'wm-a'}],
  ['path', {d: 'M13.05 4.34v3.06c0 1.37-2.1 1.37-2.1 0v-3.06l-1.06 1.05c-.1 .11-.26 .17-.4 .21-1.02 .3-1.8-.98-1.03-1.74l2.85-2.85c.34-.34 1.04-.34 1.38 0l2.85 2.85c.77 .76-.01 2.04-1.03 1.74-.14-.04-.3-.1-.4-.21l-1.06-1.05z', fill: 'var(--with-kawaii-fill-2, #FF9A66)', 'fill-opacity': 0.66, 'stroke-width': 1.2, class: 'wm-s'}],
  ['path', {d: 'M18.2 17.4h-1.4c-.12 0-.46-.21-.59-.26-.56-.21-1.17-.34-1.77-.34-.6 0-1.21 .11-1.78 .31-.12 .05-.56 .29-.66 .29h-4.8c-.12 0-.59-.26-.74-.31-.23-.08-.48-.13-.71-.2-.02-.49-.04-.98 .01-1.48 .18-1.57 .95-3.05 2.23-4 2.27-1.67 6.03-1.62 8.23 .16 .98 .8 1.63 1.93 1.9 3.16 .11 .51 .2 1.08 .16 1.6l-.08 1.07z', fill: 'var(--with-kawaii-fill-3, #FFB92E)', 'fill-opacity': 0.8, 'fill-rule': 'evenodd', stroke: 'none'}],
  ['path', {d: 'M7.9 14.2Q8.3 12.9 9.6 12.3', stroke: 'var(--with-kawaii-shine, #FFFFFF)', 'stroke-width': 0.85, 'stroke-opacity': 0.9, class: 'wm-shine'}],
  ['path', {d: 'M5.74 16.88c-.01-.48-.03-.95 .02-1.43 .14-1.29 .67-2.57 1.6-3.49 1.98-1.99 5.55-2.28 7.98-.97 .99 .53 1.82 1.39 2.32 2.4 .62 1.26 .68 2.64 .54 4.01h-1.38M11.97 17.4h-4.73', 'stroke-width': 1.5, class: 'wm-k'}],
  ['path', {d: 'M7.65 15C7.65 14.74 7.99 14.54 8.4 14.54C8.81 14.54 9.15 14.74 9.15 15C9.15 15.26 8.81 15.47 8.4 15.47C7.99 15.47 7.65 15.26 7.65 15ZM14.85 15C14.85 14.74 15.19 14.54 15.6 14.54C16.01 14.54 16.35 14.74 16.35 15C16.35 15.26 16.01 15.47 15.6 15.47C15.19 15.47 14.85 15.26 14.85 15Z', fill: 'var(--with-kawaii-blush, #FF6F9C)', 'fill-opacity': 0.5, stroke: 'none'}],
  ['path', {d: 'M11.38 14.68Q12 15.42 12.62 14.68', stroke: 'var(--with-kawaii-face, currentColor)', 'stroke-width': 0.62}],
  ['path', {d: 'M9 14.2C9 13.76 9.36 13.4 9.8 13.4C10.24 13.4 10.6 13.76 10.6 14.2C10.6 14.64 10.24 15 9.8 15C9.36 15 9 14.64 9 14.2ZM13.4 14.2C13.4 13.76 13.76 13.4 14.2 13.4C14.64 13.4 15 13.76 15 14.2C15 14.64 14.64 15 14.2 15C13.76 15 13.4 14.64 13.4 14.2Z', fill: 'var(--with-kawaii-face, currentColor)', stroke: 'none'}],
  ['path', {d: 'M9.28 13.92C9.28 13.77 9.41 13.64 9.56 13.64C9.71 13.64 9.84 13.77 9.84 13.92C9.84 14.07 9.71 14.2 9.56 14.2C9.41 14.2 9.28 14.07 9.28 13.92ZM13.68 13.92C13.68 13.77 13.81 13.64 13.96 13.64C14.11 13.64 14.24 13.77 14.24 13.92C14.24 14.07 14.11 14.2 13.96 14.2C13.81 14.2 13.68 14.07 13.68 13.92Z', fill: 'var(--with-kawaii-shine, #FFFFFF)', stroke: 'none', class: 'wm-shine'}],
  ['path', {d: 'M2.4 17.4C4 16.6 5.6 16.6 7.2 17.4C8.8 18.2 10.4 18.2 12 17.4C13.6 16.6 15.2 16.6 16.8 17.4C18.4 18.2 20 18.2 21.6 17.4C22.2 17.2 22.6 17.6 22.6 18.2V20.4C22.6 21.4 22 22 21 22H3C2 22 1.4 21.4 1.4 20.4V18.4C1.4 17.8 1.8 17.6 2.4 17.4Z', fill: 'var(--with-kawaii-fill-5, #5AB4FF)', 'fill-opacity': 0.55, 'stroke-width': 1.5, class: 'wm-k'}],
  ['path', {d: 'M6.4 20H9M14 20.2H17.4', 'stroke-width': 1, class: 'wm-k'}],
]
export default function render() {
  return NODES.map(([tag, attrs]) => [tag, { ...attrs }])
}
