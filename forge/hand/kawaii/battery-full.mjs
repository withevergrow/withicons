// forge/hand/kawaii/battery-full.mjs: a full mint battery beaming with joy
// Painted back to front; overlaps are already cut away, so the translucent pastels never show a line through.
const NODES = [
  ['path', {d: 'M20.6 9.2H21.2C22.2 9.2 22.8 9.9 22.8 10.9V13.1C22.8 14.1 22.2 14.8 21.2 14.8H20.6Z', fill: 'var(--with-kawaii-fill-5, #8FA3BF)', 'fill-opacity': 0.5, 'stroke-width': 1.35, class: 'wm-k'}],
  ['path', {d: 'M1.6 9.2C1.6 6.92 3.12 5.4 5.4 5.4L16.8 5.4C19.08 5.4 20.6 6.92 20.6 9.2L20.6 14.8C20.6 17.08 19.08 18.6 16.8 18.6L5.4 18.6C3.12 18.6 1.6 17.08 1.6 14.8Z', fill: 'var(--with-kawaii-fill-4, #35B96B)', 'fill-opacity': 0.66, stroke: 'none', class: 'wm-a'}],
  ['path', {d: 'M1.6 9.2C1.6 6.92 3.12 5.4 5.4 5.4L16.8 5.4C19.08 5.4 20.6 6.92 20.6 9.2L20.6 14.8C20.6 17.08 19.08 18.6 16.8 18.6L5.4 18.6C3.12 18.6 1.6 17.08 1.6 14.8Z', 'stroke-width': 1.6, class: 'wm-k'}],
  ['path', {d: 'M4.4 8H6.8', stroke: 'var(--with-kawaii-shine, #FFFFFF)', 'stroke-width': 0.85, 'stroke-opacity': 0.9, class: 'wm-shine'}],
  ['path', {d: 'M6.05 12.7C6.05 12.37 6.48 12.11 7 12.11C7.52 12.11 7.95 12.37 7.95 12.7C7.95 13.03 7.52 13.29 7 13.29C6.48 13.29 6.05 13.03 6.05 12.7ZM14.25 12.7C14.25 12.37 14.68 12.11 15.2 12.11C15.72 12.11 16.15 12.37 16.15 12.7C16.15 13.03 15.72 13.29 15.2 13.29C14.68 13.29 14.25 13.03 14.25 12.7Z', fill: 'var(--with-kawaii-blush, #FF6F9C)', 'fill-opacity': 0.5, stroke: 'none'}],
  ['path', {d: 'M7.55 11.98Q8.5 10.56 9.45 11.98M12.75 11.98Q13.7 10.56 14.65 11.98', stroke: 'var(--with-kawaii-face, currentColor)', 'stroke-width': 0.75}],
  ['path', {d: 'M10.2 12.2H12C12 13.43 10.2 13.43 10.2 12.2Z', fill: 'var(--with-kawaii-face, currentColor)', stroke: 'none'}],
]
export default function render() {
  return NODES.map(([tag, attrs]) => [tag, { ...attrs }])
}
