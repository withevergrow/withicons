// forge/hand/kawaii/graduation-cap.mjs: a violet mortarboard with a smiling cap and a swinging gold tassel
// Painted back to front; overlaps are already cut away, so the translucent pastels never show a line through.
const NODES = [
  ['path', {d: 'M18.6 9.68l-5.4 2.55c-.66 .32-1.74 .32-2.4 0l-5.4-2.55v7.72c0 .11 .1 .2 .17 .29 .19 .26 .43 .48 .7 .66 .96 .64 2.19 .99 3.33 1.13l.96 .11 .98 .05h1l1.07-.07 .95-.12c1.13-.14 2.33-.52 3.27-1.18 .23-.16 .45-.36 .6-.6 .06-.09 .17-.16 .17-.27v-7.72z', fill: 'var(--with-kawaii-fill-6, #8A55E8)', 'fill-opacity': 0.66, 'fill-rule': 'evenodd', stroke: 'none'}],
  ['path', {d: 'M5.4 9.72v7.68c0 .12 .29 .42 .37 .51 .44 .52 1.43 1 2.08 1.17l.92 .25 1.01 .17 1.06 .11 1.13 .04 1.14-.04 1.06-.1 1.01-.17 .93-.24c.66-.17 1.65-.65 2.1-1.16 .07-.08 .39-.43 .39-.54v-7.68', 'stroke-width': 1.5, class: 'wm-k'}],
  ['path', {d: 'M10.73 3C11.49 2.64 12.51 2.64 13.27 3L21.73 7C22.49 7.36 22.49 7.84 21.73 8.2L13.27 12.2C12.51 12.56 11.49 12.56 10.73 12.2L2.27 8.2C1.51 7.84 1.51 7.36 2.27 7ZM10.95 7.6C10.95 7.16 11.42 6.8 12 6.8C12.58 6.8 13.05 7.16 13.05 7.6C13.05 8.04 12.58 8.4 12 8.4C11.42 8.4 10.95 8.04 10.95 7.6Z', fill: 'var(--with-kawaii-fill-6, #6C5FA8)', 'fill-opacity': 0.66, 'fill-rule': 'evenodd', stroke: 'none'}],
  ['path', {d: 'M6.2 7.2L9.4 5.7', stroke: 'var(--with-kawaii-shine, #FFFFFF)', 'stroke-width': 0.85, 'stroke-opacity': 0.9, class: 'wm-shine'}],
  ['path', {d: 'M10.73 3C11.49 2.64 12.51 2.64 13.27 3L21.73 7C22.49 7.36 22.49 7.84 21.73 8.2L13.27 12.2C12.51 12.56 11.49 12.56 10.73 12.2L2.27 8.2C1.51 7.84 1.51 7.36 2.27 7Z', 'stroke-width': 1.5, class: 'wm-k'}],
  ['path', {d: 'M13.05 7.84l7.75 1.76v3.97', 'stroke-width': 1.25, class: 'wm-k'}],
  ['path', {d: 'M20.8 13.6C21.9 14.6 22.5 16.6 22.4 18.4Q20.8 19.2 19.2 18.4C19.1 16.6 19.7 14.6 20.8 13.6Z', fill: 'var(--with-kawaii-fill-3, #FFB92E)', 'fill-opacity': 0.8, 'stroke-width': 1.2, class: 'wm-k'}],
  ['path', {d: 'M10.95 7.6C10.95 7.16 11.42 6.8 12 6.8C12.58 6.8 13.05 7.16 13.05 7.6C13.05 8.04 12.58 8.4 12 8.4C11.42 8.4 10.95 8.04 10.95 7.6Z', fill: 'var(--with-kawaii-fill-3, #FFB92E)', 'fill-opacity': 0.8, 'stroke-width': 1, class: 'wm-k'}],
  ['path', {d: 'M7.45 16.6C7.45 16.33 7.81 16.1 8.25 16.1C8.69 16.1 9.05 16.33 9.05 16.6C9.05 16.87 8.69 17.1 8.25 17.1C7.81 17.1 7.45 16.87 7.45 16.6ZM14.95 16.6C14.95 16.33 15.31 16.1 15.75 16.1C16.19 16.1 16.55 16.33 16.55 16.6C16.55 16.87 16.19 17.1 15.75 17.1C15.31 17.1 14.95 16.87 14.95 16.6Z', fill: 'var(--with-kawaii-blush, #FF6F9C)', 'fill-opacity': 0.5, stroke: 'none'}],
  ['path', {d: 'M11.38 16.23Q12 16.97 12.62 16.23', stroke: 'var(--with-kawaii-face, currentColor)', 'stroke-width': 0.62}],
  ['path', {d: 'M8.78 15.6C8.78 15.15 9.15 14.78 9.6 14.78C10.05 14.78 10.42 15.15 10.42 15.6C10.42 16.05 10.05 16.42 9.6 16.42C9.15 16.42 8.78 16.05 8.78 15.6ZM13.58 15.6C13.58 15.15 13.95 14.78 14.4 14.78C14.85 14.78 15.22 15.15 15.22 15.6C15.22 16.05 14.85 16.42 14.4 16.42C13.95 16.42 13.58 16.05 13.58 15.6Z', fill: 'var(--with-kawaii-face, currentColor)', stroke: 'none'}],
  ['path', {d: 'M9.07 15.31C9.07 15.15 9.2 15.03 9.35 15.03C9.51 15.03 9.64 15.15 9.64 15.31C9.64 15.47 9.51 15.6 9.35 15.6C9.2 15.6 9.07 15.47 9.07 15.31ZM13.87 15.31C13.87 15.15 14 15.03 14.15 15.03C14.31 15.03 14.44 15.15 14.44 15.31C14.44 15.47 14.31 15.6 14.15 15.6C14 15.6 13.87 15.47 13.87 15.31Z', fill: 'var(--with-kawaii-shine, #FFFFFF)', stroke: 'none', class: 'wm-shine'}],
]
export default function render() {
  return NODES.map(([tag, attrs]) => [tag, { ...attrs }])
}
