// forge/hand/kawaii/battery.mjs: a mostly charged mint battery with a happy face and grey cap
// Painted back to front; overlaps are already cut away, so the translucent pastels never show a line through.
const NODES = [
  ['path', {d: 'M20.6 9.2H21.2C22.2 9.2 22.8 9.9 22.8 10.9V13.1C22.8 14.1 22.2 14.8 21.2 14.8H20.6Z', fill: 'var(--with-kawaii-fill-5, #8FA3BF)', 'fill-opacity': 0.5, 'stroke-width': 1.35, class: 'wm-k'}],
  ['path', {d: 'M20.59 8.88c-.17-1.47-.73-2.5-2.11-3.14-.38-.18-.86-.32-1.28-.32h-2v13.18h1.76c.34 0 .68-.08 1.01-.17 1.7-.46 2.63-1.89 2.63-3.63v-5.92z', fill: 'var(--with-kawaii-fill-5, #C4D4EC)', 'fill-opacity': 0.32, stroke: 'none'}],
  ['path', {d: 'M15.2 5.4h-10.2c-.33 .02-.7 .13-1.01 .24-1.56 .53-2.39 1.94-2.39 3.56v5.68c0 1.59 .89 2.99 2.42 3.5 .3 .1 .66 .2 .98 .2h10.2v-13.18z', fill: 'var(--with-kawaii-fill-4, #45D99A)', 'fill-opacity': 0.55, stroke: 'none', class: 'wm-a'}],
  ['path', {d: 'M1.6 9.2C1.6 6.92 3.12 5.4 5.4 5.4L16.8 5.4C19.08 5.4 20.6 6.92 20.6 9.2L20.6 14.8C20.6 17.08 19.08 18.6 16.8 18.6L5.4 18.6C3.12 18.6 1.6 17.08 1.6 14.8Z', 'stroke-width': 1.6, class: 'wm-k'}],
  ['path', {d: 'M4.4 8H6.8', stroke: 'var(--with-kawaii-shine, #FFFFFF)', 'stroke-width': 0.85, 'stroke-opacity': 0.9, class: 'wm-shine'}],
  ['path', {d: 'M5.15 12.8C5.15 12.47 5.58 12.21 6.1 12.21C6.62 12.21 7.05 12.47 7.05 12.8C7.05 13.13 6.62 13.39 6.1 13.39C5.58 13.39 5.15 13.13 5.15 12.8ZM12.75 12.8C12.75 12.47 13.18 12.21 13.7 12.21C14.22 12.21 14.65 12.47 14.65 12.8C14.65 13.13 14.22 13.39 13.7 13.39C13.18 13.39 12.75 13.13 12.75 12.8Z', fill: 'var(--with-kawaii-blush, #FF6F9C)', 'fill-opacity': 0.5, stroke: 'none'}],
  ['path', {d: 'M9.28 12.33Q9.9 13.07 10.52 12.33', stroke: 'var(--with-kawaii-face, currentColor)', 'stroke-width': 0.62}],
  ['path', {d: 'M6.62 11.7C6.62 11.21 7.01 10.82 7.5 10.82C7.99 10.82 8.38 11.21 8.38 11.7C8.38 12.19 7.99 12.58 7.5 12.58C7.01 12.58 6.62 12.19 6.62 11.7ZM11.42 11.7C11.42 11.21 11.81 10.82 12.3 10.82C12.79 10.82 13.18 11.21 13.18 11.7C13.18 12.19 12.79 12.58 12.3 12.58C11.81 12.58 11.42 12.19 11.42 11.7Z', fill: 'var(--with-kawaii-face, currentColor)', stroke: 'none'}],
  ['path', {d: 'M6.93 11.39C6.93 11.22 7.07 11.08 7.24 11.08C7.41 11.08 7.54 11.22 7.54 11.39C7.54 11.56 7.41 11.7 7.24 11.7C7.07 11.7 6.93 11.56 6.93 11.39ZM11.73 11.39C11.73 11.22 11.87 11.08 12.04 11.08C12.21 11.08 12.34 11.22 12.34 11.39C12.34 11.56 12.21 11.7 12.04 11.7C11.87 11.7 11.73 11.56 11.73 11.39Z', fill: 'var(--with-kawaii-shine, #FFFFFF)', stroke: 'none', class: 'wm-shine'}],
]
export default function render() {
  return NODES.map(([tag, attrs]) => [tag, { ...attrs }])
}
