// forge/hand/kawaii/usb.mjs: the USB trident as chunky candy: blue stem and arms ending in an arrow, a ball and a block
// Painted back to front; overlaps are already cut away, so the translucent pastels never show a line through.
const NODES = [
  ['path', {d: 'M18.6 8.8h-2v1.2l-3.6 1.93v-6.33h-1.99v9.08l-3.61-2.06v-2.03c-.47 .22-.94 .38-1.47 .28-.18-.04-.36-.12-.53-.17v2.72c.01 .18 .29 .52 .44 .61l5.16 2.95c0 .1 0 .2 0 .3 .76-.21 1.23-.21 1.99-.01v-3.07l5.17-2.77c.27-.14 .44-.54 .44-.83v-1.8z', fill: 'var(--with-kawaii-fill-5, #5AB4FF)', 'fill-opacity': 0.55, 'fill-rule': 'evenodd', stroke: 'none'}],
  ['path', {d: 'M16.6 8.81v1.19l-3.6 1.93v-6.32M11.01 5.61v9.07l-3.61-2.06v-2M5.4 10.72v2.63c0 .28 .27 .59 .5 .72l5.1 2.91c0 .1 0 .2 0 .3M12.99 17.24v-3.04l5.11-2.73c.22-.12 .49-.52 .5-.78v-1.87', 'stroke-width': 1.3, class: 'wm-k'}],
  ['path', {d: 'M11.58 1.48C11.83 1.07 12.17 1.07 12.42 1.48L14.58 4.92C14.83 5.33 14.68 5.6 14.2 5.6L9.8 5.6C9.32 5.6 9.17 5.33 9.42 4.92Z', fill: 'var(--with-kawaii-fill-3, #FFB92E)', 'fill-opacity': 0.8, 'stroke-width': 1.35, class: 'wm-k'}],
  ['path', {d: 'M4.2 8.8C4.2 7.64 5.14 6.7 6.3 6.7C7.46 6.7 8.4 7.64 8.4 8.8C8.4 9.96 7.46 10.9 6.3 10.9C5.14 10.9 4.2 9.96 4.2 8.8Z', fill: 'var(--with-kawaii-fill-1, #FF6FA5)', 'fill-opacity': 0.55, 'stroke-width': 1.35, class: 'wm-k'}],
  ['path', {d: 'M15.6 5.6C15.6 5.12 15.92 4.8 16.4 4.8L18.8 4.8C19.28 4.8 19.6 5.12 19.6 5.6L19.6 8C19.6 8.48 19.28 8.8 18.8 8.8L16.4 8.8C15.92 8.8 15.6 8.48 15.6 8Z', fill: 'var(--with-kawaii-fill-4, #45D99A)', 'fill-opacity': 0.55, 'stroke-width': 1.35, class: 'wm-k'}],
  ['path', {d: 'M9.1 20C9.1 18.4 10.4 17.1 12 17.1C13.6 17.1 14.9 18.4 14.9 20C14.9 21.6 13.6 22.9 12 22.9C10.4 22.9 9.1 21.6 9.1 20Z', fill: 'var(--with-kawaii-fill-6, #A98BFF)', 'fill-opacity': 0.58, 'stroke-width': 1.45, class: 'wm-k'}],
  ['path', {d: 'M10.8 19.6Q11 18.9 11.7 18.7', stroke: 'var(--with-kawaii-shine, #FFFFFF)', 'stroke-width': 0.65, 'stroke-opacity': 0.9, class: 'wm-shine'}],
]
export default function render() {
  return NODES.map(([tag, attrs]) => [tag, { ...attrs }])
}
