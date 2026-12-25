// forge/hand/kawaii/sunset.mjs: a sleepy orange sun sinking into violet waves with an arrow pointing down
// Painted back to front; overlaps are already cut away, so the translucent pastels never show a line through.
const NODES = [
  ['path', {d: 'M19.92 14.48L21.56 14.04M18.09 11.11L19.36 9.98M5.91 11.11L4.64 9.98M4.08 14.48L2.44 14.04', 'stroke-width': 1.5, class: 'wm-a'}],
  ['path', {d: 'M12.74 8.14c-.1 .07-.19 .16-.3 .22-.33 .17-.87 .1-1.13-.17l-2.85-2.85c-.77-.76 .01-2.04 1.03-1.74 .14 .04 .3 .1 .4 .21l1.06 1.06v-3.07c0-1.37 2.1-1.37 2.1 0v3.06l1.06-1.05c.14-.14 .36-.21 .54-.24 .75-.11 1.36 .6 1.15 1.32-.04 .14-.1 .3-.21 .4l-2.85 2.85z', fill: 'var(--with-kawaii-fill-2, #FF9A66)', 'fill-opacity': 0.66, 'stroke-width': 1.2, class: 'wm-s'}],
  ['path', {d: 'M18.2 17.4h-1.4c-.12 0-.46-.21-.59-.26-.56-.21-1.17-.34-1.77-.34-.6 0-1.21 .11-1.78 .31-.12 .05-.56 .29-.66 .29h-4.8c-.12 0-.59-.26-.74-.31-.23-.08-.48-.13-.71-.2-.02-.49-.04-.98 .01-1.48 .18-1.57 .95-3.05 2.23-4 2.27-1.67 6.03-1.62 8.23 .16 .98 .8 1.63 1.93 1.9 3.16 .11 .51 .2 1.08 .16 1.6l-.08 1.07z', fill: 'var(--with-kawaii-fill-2, #FF8A2B)', 'fill-opacity': 0.75, 'fill-rule': 'evenodd', stroke: 'none'}],
  ['path', {d: 'M7.9 14.2Q8.3 12.9 9.6 12.3', stroke: 'var(--with-kawaii-shine, #FFFFFF)', 'stroke-width': 0.85, 'stroke-opacity': 0.9, class: 'wm-shine'}],
  ['path', {d: 'M5.74 16.88c-.01-.48-.03-.95 .02-1.43 .14-1.29 .67-2.57 1.6-3.49 1.98-1.99 5.55-2.28 7.98-.97 .99 .53 1.82 1.39 2.32 2.4 .62 1.26 .68 2.64 .54 4.01h-1.38M11.97 17.4h-4.73', 'stroke-width': 1.5, class: 'wm-k'}],
  ['path', {d: 'M7.65 15C7.65 14.74 7.99 14.54 8.4 14.54C8.81 14.54 9.15 14.74 9.15 15C9.15 15.26 8.81 15.47 8.4 15.47C7.99 15.47 7.65 15.26 7.65 15ZM14.85 15C14.85 14.74 15.19 14.54 15.6 14.54C16.01 14.54 16.35 14.74 16.35 15C16.35 15.26 16.01 15.47 15.6 15.47C15.19 15.47 14.85 15.26 14.85 15Z', fill: 'var(--with-kawaii-blush, #FF6F9C)', 'fill-opacity': 0.5, stroke: 'none'}],
  ['path', {d: 'M9 14.04Q9.8 15 10.6 14.04M13.4 14.04Q14.2 15 15 14.04M11.38 14.78Q12 15.52 12.62 14.78', stroke: 'var(--with-kawaii-face, currentColor)', 'stroke-width': 0.62}],
  ['path', {d: 'M2.4 17.4C4 16.6 5.6 16.6 7.2 17.4C8.8 18.2 10.4 18.2 12 17.4C13.6 16.6 15.2 16.6 16.8 17.4C18.4 18.2 20 18.2 21.6 17.4C22.2 17.2 22.6 17.6 22.6 18.2V20.4C22.6 21.4 22 22 21 22H3C2 22 1.4 21.4 1.4 20.4V18.4C1.4 17.8 1.8 17.6 2.4 17.4Z', fill: 'var(--with-kawaii-fill-6, #8A55E8)', 'fill-opacity': 0.66, 'stroke-width': 1.5, class: 'wm-k'}],
  ['path', {d: 'M6.4 20H9M14 20.2H17.4', 'stroke-width': 1, class: 'wm-k'}],
]
export default function render() {
  return NODES.map(([tag, attrs]) => [tag, { ...attrs }])
}
