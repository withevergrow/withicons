// forge/hand/kawaii/hand-heart.mjs: an open palm with a pink sleeve holding up a big smiling heart
// Painted back to front; overlaps are already cut away, so the translucent pastels never show a line through.
const NODES = [
  ['path', {d: 'M5.6 12.2C7.1 11.4 8.4 11.1 10 11.8C10.6 12 11 12.4 11.4 12.6H14.4C16.4 12.6 16.6 14.6 15.6 15.4L19.4 13.2C20.4 12.6 21.6 12.5 22.2 13.2C23 14.2 22.4 15.4 21.6 16L15.8 20.4C14.9 21.1 13.8 21.5 12.8 21.5H5.6Z', fill: 'var(--with-kawaii-fill-2, #FFC49B)', 'fill-opacity': 0.72, 'stroke-width': 1.5, class: 'wm-k'}],
  ['path', {d: 'M15.3 15.6Q14.9 15.9 14.1 15.9H11.1', 'stroke-width': 1.35, class: 'wm-k'}],
  ['path', {d: 'M1.4 12.1C1.4 11.38 1.88 10.9 2.6 10.9L4.4 10.9C5.12 10.9 5.6 11.38 5.6 12.1L5.6 21.3C5.6 22.02 5.12 22.5 4.4 22.5L2.6 22.5C1.88 22.5 1.4 22.02 1.4 21.3Z', fill: 'var(--with-kawaii-fill-6, #A98BFF)', 'fill-opacity': 0.58, 'stroke-width': 1.5, class: 'wm-k'}],
  ['path', {d: 'M3.2 12.9V15.4', stroke: 'var(--with-kawaii-shine, #FFFFFF)', 'stroke-width': 0.85, 'stroke-opacity': 0.9, class: 'wm-shine'}],
  ['path', {d: 'M13.6 10.3C10.8 9 7.9 7 7.9 4.5C7.9 2.5 9.2 1.2 10.9 1.2C12.1 1.2 13.1 1.8 13.6 2.8C14.1 1.8 15.1 1.2 16.3 1.2C18 1.2 19.3 2.5 19.3 4.5C19.3 7 16.4 9 13.6 10.3.3Z', fill: 'var(--with-kawaii-fill-1, #FF6FA5)', 'fill-opacity': 0.55, 'stroke-width': 1.5, class: 'wm-a'}],
  ['path', {d: 'M9.7 4.3Q9.8 3.2 10.8 2.9', stroke: 'var(--with-kawaii-shine, #FFFFFF)', 'stroke-width': 0.8, 'stroke-opacity': 0.9, class: 'wm-a'}],
  ['path', {d: 'M9.85 6.25C9.85 5.99 10.19 5.79 10.6 5.79C11.01 5.79 11.35 5.99 11.35 6.25C11.35 6.51 11.01 6.72 10.6 6.72C10.19 6.72 9.85 6.51 9.85 6.25ZM15.85 6.25C15.85 5.99 16.19 5.79 16.6 5.79C17.01 5.79 17.35 5.99 17.35 6.25C17.35 6.51 17.01 6.72 16.6 6.72C16.19 6.72 15.85 6.51 15.85 6.25Z', fill: 'var(--with-kawaii-blush, #FF6F9C)', 'fill-opacity': 0.5, stroke: 'none', class: 'wm-a'}],
  ['path', {d: 'M13.1 5.8Q13.6 6.42 14.1 5.8', stroke: 'var(--with-kawaii-face, currentColor)', 'stroke-width': 0.55, class: 'wm-a'}],
  ['path', {d: 'M10.98 5.3C10.98 4.9 11.3 4.58 11.7 4.58C12.1 4.58 12.42 4.9 12.42 5.3C12.42 5.7 12.1 6.02 11.7 6.02C11.3 6.02 10.98 5.7 10.98 5.3ZM14.78 5.3C14.78 4.9 15.1 4.58 15.5 4.58C15.9 4.58 16.22 4.9 16.22 5.3C16.22 5.7 15.9 6.02 15.5 6.02C15.1 6.02 14.78 5.7 14.78 5.3Z', fill: 'var(--with-kawaii-face, currentColor)', stroke: 'none', class: 'wm-a'}],
  ['path', {d: 'M11.23 5.05C11.23 4.91 11.34 4.8 11.48 4.8C11.62 4.8 11.74 4.91 11.74 5.05C11.74 5.19 11.62 5.3 11.48 5.3C11.34 5.3 11.23 5.19 11.23 5.05ZM15.03 5.05C15.03 4.91 15.14 4.8 15.28 4.8C15.42 4.8 15.54 4.91 15.54 5.05C15.54 5.19 15.42 5.3 15.28 5.3C15.14 5.3 15.03 5.19 15.03 5.05Z', fill: 'var(--with-kawaii-shine, #FFFFFF)', stroke: 'none', class: 'wm-a'}],
]
export default function render() {
  return NODES.map(([tag, attrs]) => [tag, { ...attrs }])
}
