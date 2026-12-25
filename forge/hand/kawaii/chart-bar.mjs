// forge/hand/kawaii/chart-bar.mjs: three rounded candy bars rising in pink, yellow and blue on a baseline
// Painted back to front; overlaps are already cut away, so the translucent pastels never show a line through.
const NODES = [
  ['path', {d: 'M3.2 12.7C3.2 11.92 3.72 11.4 4.5 11.4L6.9 11.4C7.68 11.4 8.2 11.92 8.2 12.7L8.2 19.5C8.2 20.28 7.68 20.8 6.9 20.8L4.5 20.8C3.72 20.8 3.2 20.28 3.2 19.5Z', fill: 'var(--with-kawaii-fill-1, #FF6FA5)', 'fill-opacity': 0.55, 'stroke-width': 1.5, class: 'wm-k'}],
  ['path', {d: 'M9.5 8.3C9.5 7.52 10.02 7 10.8 7L13.2 7C13.98 7 14.5 7.52 14.5 8.3L14.5 19.5C14.5 20.28 13.98 20.8 13.2 20.8L10.8 20.8C10.02 20.8 9.5 20.28 9.5 19.5Z', fill: 'var(--with-kawaii-fill-3, #FFD23A)', 'fill-opacity': 0.72, 'stroke-width': 1.5, class: 'wm-k'}],
  ['path', {d: 'M15.8 3.9C15.8 3.12 16.32 2.6 17.1 2.6L19.5 2.6C20.28 2.6 20.8 3.12 20.8 3.9L20.8 19.5C20.8 20.28 20.28 20.8 19.5 20.8L17.1 20.8C16.32 20.8 15.8 20.28 15.8 19.5Z', fill: 'var(--with-kawaii-fill-5, #5AB4FF)', 'fill-opacity': 0.55, 'stroke-width': 1.5, class: 'wm-k'}],
  ['path', {d: 'M1.8 20.8H22.2', 'stroke-width': 1.6, class: 'wm-a'}],
  ['path', {d: 'M4.9 13.1H6M11.2 8.7H12.3M17.5 4.3H18.6', stroke: 'var(--with-kawaii-shine, #FFFFFF)', 'stroke-width': 0.75, 'stroke-opacity': 0.9, class: 'wm-shine'}],
]
export default function render() {
  return NODES.map(([tag, attrs]) => [tag, { ...attrs }])
}
