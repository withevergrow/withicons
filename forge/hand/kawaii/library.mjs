// forge/hand/kawaii/library.mjs: three books on a shelf: red and yellow standing, a blue one leaning in, spines banded, one smiling
// Painted back to front; overlaps are already cut away, so the translucent pastels never show a line through.
const NODES = [
  ['path', {d: 'M8 4c-.07-.59-.34-1-1-1h-3.55c-.46 .01-.85 .48-.85 .92v1.68h5.4v-1.6zM8 7.4h-5.4v12.6c0 .46 .33 .99 .85 .99h3.63c.54 .01 .92-.47 .92-.99v-12.6z', fill: 'var(--with-kawaii-fill-1, #FF4F5E)', 'fill-opacity': 0.72, 'fill-rule': 'evenodd', stroke: 'none'}],
  ['path', {d: 'M8 5.6h-5.4v1.8h5.4v-1.8z', fill: 'var(--with-kawaii-fill-3, #FFD23A)', 'fill-opacity': 0.72, 'fill-rule': 'evenodd', stroke: 'none'}],
  ['path', {d: 'M8 20.05c-.02 .12-.03 .25-.07 .36-.12 .31-.5 .59-.83 .59h-3.69c-.5-.02-.81-.56-.81-1v-16c0-.54 .39-1 .95-1h3.5c.33 0 .71 .2 .84 .51 .06 .12 .11 .26 .11 .39v3.46', 'stroke-width': 1.5, class: 'wm-k'}],
  ['path', {d: 'M9 6.4c-.43 .08-.06-.03-.36 .06-.28 .1-.62 .38-.62 .72v1.82h3.66l-.28-1.17c-.04-.15 .01-.4 .08-.53 .21-.48 .76-.55 1.21-.66-.19-.12-.38-.24-.61-.24h-3.08zM13 14.27l-.97-3.87h-4.03v6.6h5v-2.73zM13 18.4h-5v1.6c0 .57 .43 1 1 1h3.22c.12-.02 .23-.08 .33-.14 .29-.17 .45-.53 .45-.86v-1.6z', fill: 'var(--with-kawaii-fill-3, #FFD23A)', 'fill-opacity': 0.72, 'fill-rule': 'evenodd', stroke: 'none'}],
  ['path', {d: 'M11.68 9h-3.68v1.4h4.03l-.35-1.4zM13 17h-5v1.4h5v-1.4z', fill: 'var(--with-kawaii-fill-2, #FF9A66)', 'fill-opacity': 0.66, 'fill-rule': 'evenodd', stroke: 'none'}],
  ['path', {d: 'M13 14.3v5.75c0 .52-.43 .95-.95 .95h-3.1c-.52 0-.95-.43-.95-.95v-12.65c0-.46 .34-.99 .85-.99h3.2c.23-.01 .42 .1 .61 .21', 'stroke-width': 1.5, class: 'wm-k'}],
  ['path', {d: 'M16.28 6.77c-.21-.55-.59-.89-1.21-.73l-2.91 .73c-.4 .1-.88 .52-.77 .99l.8 3.27-.42-1.7 4.85-1.2-.34-1.36zM17.06 9.88l-4.86 1.2 1.55 6.21 4.86-1.2-1.55-6.21zM15.66 21.15c-.43 .02-.96-.1-1.09-.61l-.81-3.21 .24 .93 4.85-1.2 .53 2.13c.11 .45-.09 1.04-.59 1.17l-3.13 .79z', fill: 'var(--with-kawaii-fill-5, #5AB4FF)', 'fill-opacity': 0.55, 'fill-rule': 'evenodd', stroke: 'none', class: 'wm-a'}],
  ['path', {d: 'M16.62 8.13l-4.85 1.2 .43 1.75 4.86-1.2-.44-1.75zM18.61 16.09l-4.86 1.2 .25 .97 4.85-1.2-.24-.97z', fill: 'var(--with-kawaii-fill-3, #FFF1D2)', 'fill-opacity': 0.55, 'fill-rule': 'evenodd', stroke: 'none', class: 'wm-a'}],
  ['path', {d: 'M11.43 7.98C11.28 7.4 11.58 6.91 12.16 6.77L15.07 6.04C15.65 5.9 16.14 6.19 16.28 6.77L19.38 19.19C19.52 19.77 19.23 20.26 18.65 20.4L15.74 21.13C15.16 21.27 14.67 20.98 14.53 20.4Z', 'stroke-width': 1.5, class: 'wm-a'}],
  ['path', {d: 'M1.4 21.2H22.6', 'stroke-width': 1.6, class: 'wm-k'}],
  ['path', {d: 'M4.85 13.63Q5.3 14.2 5.75 13.63', stroke: 'var(--with-kawaii-face, currentColor)', 'stroke-width': 0.55}],
  ['path', {d: 'M3.57 13C3.57 12.68 3.83 12.42 4.15 12.42C4.47 12.42 4.73 12.68 4.73 13C4.73 13.32 4.47 13.58 4.15 13.58C3.83 13.58 3.57 13.32 3.57 13ZM5.87 13C5.87 12.68 6.13 12.42 6.45 12.42C6.77 12.42 7.03 12.68 7.03 13C7.03 13.32 6.77 13.58 6.45 13.58C6.13 13.58 5.87 13.32 5.87 13Z', fill: 'var(--with-kawaii-face, currentColor)', stroke: 'none'}],
  ['path', {d: 'M3.77 12.8C3.77 12.68 3.86 12.59 3.98 12.59C4.09 12.59 4.18 12.68 4.18 12.8C4.18 12.91 4.09 13 3.98 13C3.86 13 3.77 12.91 3.77 12.8ZM6.07 12.8C6.07 12.68 6.16 12.59 6.28 12.59C6.39 12.59 6.48 12.68 6.48 12.8C6.48 12.91 6.39 13 6.28 13C6.16 13 6.07 12.91 6.07 12.8Z', fill: 'var(--with-kawaii-shine, #FFFFFF)', stroke: 'none', class: 'wm-shine'}],
]
export default function render() {
  return NODES.map(([tag, attrs]) => [tag, { ...attrs }])
}
