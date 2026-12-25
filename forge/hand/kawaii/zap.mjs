// forge/hand/kawaii/zap.mjs: a big rounded golden lightning bolt with a happy face
// Painted back to front; overlaps are already cut away, so the translucent pastels never show a line through.
const NODES = [
  ['path', {d: 'M14.25 2.59C14.34 1.88 14.09 1.76 13.61 2.31L4.79 12.49C4.31 13.04 4.48 13.46 5.19 13.55L9.61 14.1C10.08 14.16 10.35 14.52 10.27 14.99L9.19 21.62C9.08 22.33 9.31 22.44 9.78 21.89L19.22 10.91C19.69 10.36 19.52 9.94 18.81 9.86L14.19 9.3C13.72 9.24 13.44 8.88 13.5 8.41Z', fill: 'var(--with-kawaii-fill-3, #FFB92E)', 'fill-opacity': 0.8, 'stroke-width': 1.5, class: 'wm-k'}],
  ['path', {d: 'M12.2 5.2L9.6 8.2', stroke: 'var(--with-kawaii-shine, #FFFFFF)', 'stroke-width': 1, 'stroke-opacity': 0.9, class: 'wm-shine'}],
  ['path', {d: 'M7.9 12.55C7.9 12.28 8.26 12.05 8.7 12.05C9.14 12.05 9.5 12.28 9.5 12.55C9.5 12.82 9.14 13.05 8.7 13.05C8.26 13.05 7.9 12.82 7.9 12.55ZM14.7 12.55C14.7 12.28 15.06 12.05 15.5 12.05C15.94 12.05 16.3 12.28 16.3 12.55C16.3 12.82 15.94 13.05 15.5 13.05C15.06 13.05 14.7 12.82 14.7 12.55Z', fill: 'var(--with-kawaii-blush, #FF6F9C)', 'fill-opacity': 0.5, stroke: 'none'}],
  ['path', {d: 'M11.48 12.03Q12.1 12.77 12.72 12.03', stroke: 'var(--with-kawaii-face, currentColor)', 'stroke-width': 0.62}],
  ['path', {d: 'M9.18 11.4C9.18 10.95 9.55 10.58 10 10.58C10.45 10.58 10.82 10.95 10.82 11.4C10.82 11.85 10.45 12.22 10 12.22C9.55 12.22 9.18 11.85 9.18 11.4ZM13.38 11.4C13.38 10.95 13.75 10.58 14.2 10.58C14.65 10.58 15.02 10.95 15.02 11.4C15.02 11.85 14.65 12.22 14.2 12.22C13.75 12.22 13.38 11.85 13.38 11.4Z', fill: 'var(--with-kawaii-face, currentColor)', stroke: 'none'}],
  ['path', {d: 'M9.47 11.11C9.47 10.95 9.6 10.83 9.75 10.83C9.91 10.83 10.04 10.95 10.04 11.11C10.04 11.27 9.91 11.4 9.75 11.4C9.6 11.4 9.47 11.27 9.47 11.11ZM13.67 11.11C13.67 10.95 13.8 10.83 13.95 10.83C14.11 10.83 14.24 10.95 14.24 11.11C14.24 11.27 14.11 11.4 13.95 11.4C13.8 11.4 13.67 11.27 13.67 11.11Z', fill: 'var(--with-kawaii-shine, #FFFFFF)', stroke: 'none', class: 'wm-shine'}],
]
export default function render() {
  return NODES.map(([tag, attrs]) => [tag, { ...attrs }])
}
