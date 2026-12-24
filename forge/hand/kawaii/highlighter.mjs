// forge/hand/kawaii/highlighter.mjs: a fat yellow highlighter pen with a peach nib leaving a bright pink stripe
// Painted back to front; overlaps are already cut away, so the translucent pastels never show a line through.
const NODES = [
  ['path', {d: 'M1.6 19.8C1.6 18.84 2.24 18.2 3.2 18.2L15 18.2C15.96 18.2 16.6 18.84 16.6 19.8L16.6 20.6C16.6 21.56 15.96 22.2 15 22.2L3.2 22.2C2.24 22.2 1.6 21.56 1.6 20.6Z', fill: 'var(--with-kawaii-fill-1, #FF6FA5)', 'fill-opacity': 0.55, 'stroke-width': 1.4, class: 'wm-a'}],
  ['path', {d: 'M5 16.01l2.48-2.49 2.24 2.24-1.37 1.36-3.35-1.11z', fill: 'var(--with-kawaii-fill-3, #FFF1D2)', 'fill-opacity': 0.55, 'fill-rule': 'evenodd', stroke: 'none'}],
  ['path', {d: 'M9.68 15.8l-1.33 1.32-3.35-1.11 2.44-2.45', 'stroke-width': 1.3, class: 'wm-k'}],
  ['path', {d: 'M10.5 15.95c-.29 .03-.47 .12-.72-.13l-2.36-2.36c-.18-.18-.24-.49-.13-.72l1.33-2.68c.12-.05 .05-.09 .19-.09 .42 .03 .73 .87 .98 1.12l2.36 2.36c.19 .19 .44 .25 .66 .41 .25 .18 .7 .62 .25 .84l-2.56 1.25z', fill: 'var(--with-kawaii-fill-5, #8FA3BF)', 'fill-opacity': 0.5, 'fill-rule': 'evenodd', stroke: 'none'}],
  ['path', {d: 'M12.81 13.86c.17 .17 .3 .31 .44 .49v.18l-.11 .12-2.68 1.32c-.22 .1-.52 .01-.68-.15l-2.39-2.39c-.15-.15-.19-.5-.1-.69l1.33-2.68 .12-.08 .19 .03c.15 .14 .3 .28 .45 .42', 'stroke-width': 1.4, class: 'wm-k'}],
  ['path', {d: 'M15.08 3.44l-5.34 5.34c-.59 .58-.59 1.66 0 2.25l2.47 2.47c.62 .63 1.7 .55 2.31-.05l5.29-5.29-4.73-4.72z', fill: 'var(--with-kawaii-fill-3, #FFD23A)', 'fill-opacity': 0.72, 'fill-rule': 'evenodd', stroke: 'none'}],
  ['path', {d: 'M19.81 8.16l-4.73-4.73 1.11-1.1c.08-.08 .19-.13 .29-.19 .63-.42 1.49-.29 2.02 .24l2.41 2.42c.47 .46 .58 1.27 .26 1.84-.05 .1-.08 .21-.16 .29l-1.2 1.23z', fill: 'var(--with-kawaii-fill-3, #FFB92E)', 'fill-opacity': 0.8, 'fill-rule': 'evenodd', stroke: 'none'}],
  ['path', {d: 'M16.07 2.44C16.82 1.69 17.81 1.69 18.56 2.44L20.8 4.68C21.55 5.43 21.55 6.42 20.8 7.17L14.58 13.39C13.83 14.14 12.84 14.14 12.09 13.39L9.85 11.15C9.1 10.4 9.1 9.41 9.85 8.66Z', 'stroke-width': 1.5, class: 'wm-k'}],
  ['path', {d: 'M15.14 3.63L19.61 8.1', 'stroke-width': 1.15, class: 'wm-k'}],
  ['path', {d: 'M14.7 6.05L12.34 8.41', stroke: 'var(--with-kawaii-shine, #FFFFFF)', 'stroke-width': 0.85, 'stroke-opacity': 0.9, class: 'wm-shine'}],
]
export default function render() {
  return NODES.map(([tag, attrs]) => [tag, { ...attrs }])
}
