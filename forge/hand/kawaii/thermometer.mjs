// forge/hand/kawaii/thermometer.mjs: a glass thermometer whose red mercury fills a smiling bulb, with a scale beside it
// Painted back to front; overlaps are already cut away, so the translucent pastels never show a line through.
const NODES = [
  ['path', {d: 'M5.2 12.6V5C5.2 3 6.8 1.4 8.8 1.4C10.8 1.4 12.4 3 12.4 5V12.6C13.8 13.6 14.6 15.2 14.6 16.8C14.6 20 12 22.4 8.8 22.4C5.6 22.4 3 20 3 16.8C3 15.2 3.8 13.6 5.2 12.6ZM7.41 7.74c.06-.3 .14-.58 .37-.81 .26-.25 .63-.32 .98-.33 .75 0 1.44 .38 1.44 1.22v4.6c.24 .09 .49 .18 .71 .29 1.07 .54 1.92 1.57 2.28 2.71 .88 2.8-1.14 5.78-4.09 5.97-3.12 .2-5.59-2.81-4.73-5.84 .45-1.58 1.53-2.55 3.03-3.13v-4.68z', fill: 'var(--with-kawaii-fill-5, #C4D4EC)', 'fill-opacity': 0.32, 'fill-rule': 'evenodd', stroke: 'none'}],
  ['path', {d: 'M7.41 7.74c.06-.3 .14-.58 .37-.81 .26-.25 .63-.32 .98-.33 .75 0 1.44 .38 1.44 1.22v4.6c.24 .09 .49 .18 .71 .29 1.07 .54 1.92 1.57 2.28 2.71 .88 2.8-1.14 5.78-4.09 5.97-3.12 .2-5.59-2.81-4.73-5.84 .45-1.58 1.53-2.55 3.03-3.13v-4.68z', fill: 'var(--with-kawaii-fill-1, #FF4F5E)', 'fill-opacity': 0.72, stroke: 'none'}],
  ['path', {d: 'M7.2 4.4Q7.4 3.6 8.2 3.3', stroke: 'var(--with-kawaii-shine, #FFFFFF)', 'stroke-width': 0.75, 'stroke-opacity': 0.9, class: 'wm-shine'}],
  ['path', {d: 'M5.2 12.6V5C5.2 3 6.8 1.4 8.8 1.4C10.8 1.4 12.4 3 12.4 5V12.6C13.8 13.6 14.6 15.2 14.6 16.8C14.6 20 12 22.4 8.8 22.4C5.6 22.4 3 20 3 16.8C3 15.2 3.8 13.6 5.2 12.6Z', 'stroke-width': 1.5, class: 'wm-k'}],
  ['path', {d: 'M16.2 5H20.4M16.2 9.4H18.8M16.2 13.8H20.4', 'stroke-width': 1.55, class: 'wm-a'}],
  ['path', {d: 'M8.18 17.23Q8.8 17.97 9.42 17.23', stroke: 'var(--with-kawaii-face, currentColor)', 'stroke-width': 0.62}],
  ['path', {d: 'M6.3 16.6C6.3 16.19 6.64 15.85 7.05 15.85C7.46 15.85 7.8 16.19 7.8 16.6C7.8 17.01 7.46 17.35 7.05 17.35C6.64 17.35 6.3 17.01 6.3 16.6ZM9.8 16.6C9.8 16.19 10.14 15.85 10.55 15.85C10.96 15.85 11.3 16.19 11.3 16.6C11.3 17.01 10.96 17.35 10.55 17.35C10.14 17.35 9.8 17.01 9.8 16.6Z', fill: 'var(--with-kawaii-face, currentColor)', stroke: 'none'}],
  ['path', {d: 'M6.56 16.34C6.56 16.19 6.68 16.08 6.83 16.08C6.97 16.08 7.09 16.19 7.09 16.34C7.09 16.48 6.97 16.6 6.83 16.6C6.68 16.6 6.56 16.48 6.56 16.34ZM10.06 16.34C10.06 16.19 10.18 16.08 10.33 16.08C10.47 16.08 10.59 16.19 10.59 16.34C10.59 16.48 10.47 16.6 10.33 16.6C10.18 16.6 10.06 16.48 10.06 16.34Z', fill: 'var(--with-kawaii-shine, #FFFFFF)', stroke: 'none', class: 'wm-shine'}],
  ['path', {d: 'M5.35 17.8C5.35 17.57 5.62 17.38 5.95 17.38C6.28 17.38 6.55 17.57 6.55 17.8C6.55 18.03 6.28 18.22 5.95 18.22C5.62 18.22 5.35 18.03 5.35 17.8ZM11.05 17.8C11.05 17.57 11.32 17.38 11.65 17.38C11.98 17.38 12.25 17.57 12.25 17.8C12.25 18.03 11.98 18.22 11.65 18.22C11.32 18.22 11.05 18.03 11.05 17.8Z', fill: 'var(--with-kawaii-shine, #FFFFFF)', 'fill-opacity': 0.36, stroke: 'none'}],
]
export default function render() {
  return NODES.map(([tag, attrs]) => [tag, { ...attrs }])
}
