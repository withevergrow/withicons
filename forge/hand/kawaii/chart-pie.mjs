// forge/hand/kawaii/chart-pie.mjs: a pie chart in pink, yellow and mint with a blue slice sliding out
// Painted back to front; overlaps are already cut away, so the translucent pastels never show a line through.
const NODES = [
  ['path', {d: 'M10.57 4.3c-3.72 .23-6.44 2.1-7.99 5.49 .18-.4 .36-.79 .59-1.16 1.22-2.03 3.25-3.53 5.55-4.08 .61-.15 1.22-.21 1.85-.25zM19.7 13.2c-.02 .59-.06 1.19-.18 1.77-.34 1.69-1.2 3.3-2.43 4.52-4.2 4.2-11.35 3.14-14.14-2.11-.72-1.34-.97-2.68-1.05-4.18h17.8z', fill: 'var(--with-kawaii-fill-1, #FF6FA5)', 'fill-opacity': 0.55, 'fill-rule': 'evenodd', stroke: 'none'}],
  ['path', {d: 'M10.8 13.2L1.9 13.2C1.9 10.84 2.84 8.58 4.51 6.91C6.18 5.24 8.44 4.3 10.8 4.3Z', fill: 'var(--with-kawaii-fill-3, #FFD23A)', 'fill-opacity': 0.72, stroke: 'none'}],
  ['path', {d: 'M10.8 13.2L19.7 13.2C19.7 16.05 18.34 18.73 16.03 20.4C13.73 22.07 10.76 22.54 8.05 21.66C5.34 20.78 3.22 18.66 2.34 15.95C1.46 13.24 1.93 10.27 3.6 7.97C5.27 5.66 7.95 4.3 10.8 4.3Z', 'stroke-width': 1.5, class: 'wm-k'}],
  ['path', {d: 'M10.8 13.2H1.9', 'stroke-width': 1.35, class: 'wm-k'}],
  ['path', {d: 'M13.6 10.4L13.6 2C15.83 2 17.96 2.88 19.54 4.46C21.12 6.04 22 8.17 22 10.4Z', fill: 'var(--with-kawaii-fill-5, #5AB4FF)', 'fill-opacity': 0.55, 'stroke-width': 1.5, class: 'wm-a'}],
  ['path', {d: 'M15.6 4.4Q17.2 5 18.2 6', stroke: 'var(--with-kawaii-shine, #FFFFFF)', 'stroke-width': 0.75, 'stroke-opacity': 0.9, class: 'wm-a'}],
  ['path', {d: 'M4.2 10.4Q4.9 8.4 6.4 7.2', stroke: 'var(--with-kawaii-shine, #FFFFFF)', 'stroke-width': 0.85, 'stroke-opacity': 0.9, class: 'wm-shine'}],
  ['path', {d: 'M5.95 17.9C5.95 17.64 6.29 17.43 6.7 17.43C7.11 17.43 7.45 17.64 7.45 17.9C7.45 18.16 7.11 18.36 6.7 18.36C6.29 18.36 5.95 18.16 5.95 17.9ZM12.95 17.9C12.95 17.64 13.29 17.43 13.7 17.43C14.11 17.43 14.45 17.64 14.45 17.9C14.45 18.16 14.11 18.36 13.7 18.36C13.29 18.36 12.95 18.16 12.95 17.9Z', fill: 'var(--with-kawaii-blush, #FF6F9C)', 'fill-opacity': 0.5, stroke: 'none'}],
  ['path', {d: 'M9.58 17.53Q10.2 18.27 10.82 17.53', stroke: 'var(--with-kawaii-face, currentColor)', 'stroke-width': 0.62}],
  ['path', {d: 'M7.1 17C7.1 16.56 7.46 16.2 7.9 16.2C8.34 16.2 8.7 16.56 8.7 17C8.7 17.44 8.34 17.8 7.9 17.8C7.46 17.8 7.1 17.44 7.1 17ZM11.7 17C11.7 16.56 12.06 16.2 12.5 16.2C12.94 16.2 13.3 16.56 13.3 17C13.3 17.44 12.94 17.8 12.5 17.8C12.06 17.8 11.7 17.44 11.7 17Z', fill: 'var(--with-kawaii-face, currentColor)', stroke: 'none'}],
  ['path', {d: 'M7.38 16.72C7.38 16.57 7.51 16.44 7.66 16.44C7.81 16.44 7.94 16.57 7.94 16.72C7.94 16.87 7.81 17 7.66 17C7.51 17 7.38 16.87 7.38 16.72ZM11.98 16.72C11.98 16.57 12.11 16.44 12.26 16.44C12.41 16.44 12.54 16.57 12.54 16.72C12.54 16.87 12.41 17 12.26 17C12.11 17 11.98 16.87 11.98 16.72Z', fill: 'var(--with-kawaii-shine, #FFFFFF)', stroke: 'none', class: 'wm-shine'}],
]
export default function render() {
  return NODES.map(([tag, attrs]) => [tag, { ...attrs }])
}
