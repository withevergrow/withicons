// forge/hand/kawaii/flame.mjs: a round orange flame with a yellow heart and a warm smile
// Painted back to front; overlaps are already cut away, so the translucent pastels never show a line through.
const NODES = [
  ['path', {d: 'M12.6 1.4C13.4 4.8 19.8 8 19.8 14.4C19.8 19 16.6 22.4 12 22.4C7.4 22.4 4.2 19 4.2 14.6C4.2 11.4 5.6 9 7 7C7.8 8.4 8.6 9.2 9.6 9.4C9.4 6.2 10.4 3.2 12.6 1.4ZM12.2 10.6C13 12.8 16.8 13.8 16.8 17C16.8 19.6 14.8 21.2 12 21.2C9.2 21.2 7.2 19.4 7.2 17C7.2 15.4 8 14.2 8.8 13.4C9.4 14 10 14.2 10.6 14.2C10.6 12.8 11 11.6 12.2 10.6Z', fill: 'var(--with-kawaii-fill-2, #FF8A2B)', 'fill-opacity': 0.75, 'fill-rule': 'evenodd', stroke: 'none'}],
  ['path', {d: 'M12.2 10.6C13 12.8 16.8 13.8 16.8 17C16.8 19.6 14.8 21.2 12 21.2C9.2 21.2 7.2 19.4 7.2 17C7.2 15.4 8 14.2 8.8 13.4C9.4 14 10 14.2 10.6 14.2C10.6 12.8 11 11.6 12.2 10.6Z', fill: 'var(--with-kawaii-fill-3, #FFD23A)', 'fill-opacity': 0.72, stroke: 'none', class: 'wm-a'}],
  ['path', {d: 'M6.2 13.4Q6.4 11.9 7 10.8', stroke: 'var(--with-kawaii-shine, #FFFFFF)', 'stroke-width': 0.85, 'stroke-opacity': 0.9, class: 'wm-shine'}],
  ['path', {d: 'M12.6 1.4C13.4 4.8 19.8 8 19.8 14.4C19.8 19 16.6 22.4 12 22.4C7.4 22.4 4.2 19 4.2 14.6C4.2 11.4 5.6 9 7 7C7.8 8.4 8.6 9.2 9.6 9.4C9.4 6.2 10.4 3.2 12.6 1.4Z', 'stroke-width': 1.5, class: 'wm-k'}],
  ['path', {d: 'M7.95 17.5C7.95 17.24 8.29 17.04 8.7 17.04C9.11 17.04 9.45 17.24 9.45 17.5C9.45 17.76 9.11 17.97 8.7 17.97C8.29 17.97 7.95 17.76 7.95 17.5ZM14.55 17.5C14.55 17.24 14.89 17.04 15.3 17.04C15.71 17.04 16.05 17.24 16.05 17.5C16.05 17.76 15.71 17.97 15.3 17.97C14.89 17.97 14.55 17.76 14.55 17.5Z', fill: 'var(--with-kawaii-blush, #FF6F9C)', 'fill-opacity': 0.5, stroke: 'none'}],
  ['path', {d: 'M11.38 17.03Q12 17.77 12.62 17.03', stroke: 'var(--with-kawaii-face, currentColor)', 'stroke-width': 0.62}],
  ['path', {d: 'M9.08 16.4C9.08 15.95 9.45 15.58 9.9 15.58C10.35 15.58 10.72 15.95 10.72 16.4C10.72 16.85 10.35 17.22 9.9 17.22C9.45 17.22 9.08 16.85 9.08 16.4ZM13.28 16.4C13.28 15.95 13.65 15.58 14.1 15.58C14.55 15.58 14.92 15.95 14.92 16.4C14.92 16.85 14.55 17.22 14.1 17.22C13.65 17.22 13.28 16.85 13.28 16.4Z', fill: 'var(--with-kawaii-face, currentColor)', stroke: 'none'}],
  ['path', {d: 'M9.37 16.11C9.37 15.95 9.5 15.83 9.65 15.83C9.81 15.83 9.94 15.95 9.94 16.11C9.94 16.27 9.81 16.4 9.65 16.4C9.5 16.4 9.37 16.27 9.37 16.11ZM13.57 16.11C13.57 15.95 13.7 15.83 13.85 15.83C14.01 15.83 14.14 15.95 14.14 16.11C14.14 16.27 14.01 16.4 13.85 16.4C13.7 16.4 13.57 16.27 13.57 16.11Z', fill: 'var(--with-kawaii-shine, #FFFFFF)', stroke: 'none', class: 'wm-shine'}],
]
export default function render() {
  return NODES.map(([tag, attrs]) => [tag, { ...attrs }])
}
