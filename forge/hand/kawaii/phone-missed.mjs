// forge/hand/kawaii/phone-missed.mjs: a mint handset with a red arrow bouncing away
// Painted back to front; overlaps are already cut away, so the translucent pastels never show a line through.
const NODES = [
  ['path', {d: 'M5 3H8C8.8 3 9.5 3.7 9.5 4.5V6C9.5 7.25 8.5 7.25 8.5 8.5C8.5 12.4 11.6 15.5 15.5 15.5C16.75 15.5 16.75 14.5 18 14.5H19.5C20.3 14.5 21 15.2 21 16V19C21 20.1 20.1 21 19 21C10.2 21 3 13.8 3 5C3 3.9 3.9 3 5 3Z', fill: 'var(--with-kawaii-fill-4, #45D99A)', 'fill-opacity': 0.55, 'stroke-width': 1.5, class: 'wm-k'}],
  ['path', {d: 'M5 5.2H6.8', stroke: 'var(--with-kawaii-shine, #FFFFFF)', 'stroke-width': 0.8, 'stroke-opacity': 0.9, class: 'wm-shine'}],
  ['path', {d: 'M17.23 6.36l-2.77-2.88h2.74c.87 0 1.17-1.17 .45-1.61-.12-.08-.27-.14-.41-.14h-4.84c-.41-.01-.87 .36-.87 .8v4.87c-.01 1.14 1.75 1.14 1.75 0v-2.63l3.4 3.53c.27 .29 .87 .18 1.13-.07l5-4.8c.82-.79-.39-2.05-1.22-1.26l-4.36 4.19z', fill: 'var(--with-kawaii-fill-1, #FF4F5E)', 'fill-opacity': 0.72, 'stroke-width': 1.05, class: 'wm-s'}],
]
export default function render() {
  return NODES.map(([tag, attrs]) => [tag, { ...attrs }])
}
