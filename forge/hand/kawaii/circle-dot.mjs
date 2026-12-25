// forge/hand/kawaii/circle-dot.mjs: a blue ring button with a white rim and a deep blue centre dot
// Painted back to front; overlaps are already cut away, so the translucent pastels never show a line through.
const NODES = [
  ['path', {d: 'M2.2 12C2.2 6.59 6.59 2.2 12 2.2C17.41 2.2 21.8 6.59 21.8 12C21.8 17.41 17.41 21.8 12 21.8C6.59 21.8 2.2 17.41 2.2 12ZM8.4 12C8.4 10.01 10.01 8.4 12 8.4C13.99 8.4 15.6 10.01 15.6 12C15.6 13.99 13.99 15.6 12 15.6C10.01 15.6 8.4 13.99 8.4 12Z', fill: 'var(--with-kawaii-fill-5, #5AB4FF)', 'fill-opacity': 0.55, 'fill-rule': 'evenodd', stroke: 'none'}],
  ['path', {d: 'M2.2 12C2.2 6.59 6.59 2.2 12 2.2C17.41 2.2 21.8 6.59 21.8 12C21.8 17.41 17.41 21.8 12 21.8C6.59 21.8 2.2 17.41 2.2 12Z', 'stroke-width': 1.5, class: 'wm-k'}],
  ['path', {d: 'M8.4 12C8.4 10.01 10.01 8.4 12 8.4C13.99 8.4 15.6 10.01 15.6 12C15.6 13.99 13.99 15.6 12 15.6C10.01 15.6 8.4 13.99 8.4 12Z', fill: 'var(--with-kawaii-fill-5, #3E78E0)', 'fill-opacity': 0.66, 'stroke-width': 1.45, class: 'wm-k'}],
  ['path', {d: 'M5.4 8.6Q6.5 6.4 8.7 5.4', stroke: 'var(--with-kawaii-shine, #FFFFFF)', 'stroke-width': 0.95, 'stroke-opacity': 0.9, class: 'wm-shine'}],
  ['path', {d: 'M10.6 11.4Q11 10.6 11.8 10.4', stroke: 'var(--with-kawaii-shine, #FFFFFF)', 'stroke-width': 0.7, 'stroke-opacity': 0.9, class: 'wm-shine'}],
]
export default function render() {
  return NODES.map(([tag, attrs]) => [tag, { ...attrs }])
}
