// forge/hand/kawaii/cast.mjs: a blue TV screen smiling while pink cast waves ripple from its corner
// Painted back to front; overlaps are already cut away, so the translucent pastels never show a line through.
const NODES = [
  ['path', {d: 'M22.19 5.36c-.05-.36-.11-.72-.27-1.05-.42-.82-1.33-1.31-2.24-1.31h-15.36c-1.29 0-2.51 1.02-2.51 2.36v5.04l1.04 .05 1.02 .15 .99 .25 .95 .33 .91 .43 .91 .54 .85 .62 .79 .71 .71 .78 .63 .85 .52 .85 .46 .96 .36 1.02 .25 .99 .15 1.02 .05 1.05h7.28c1.49 0 2.52-1.14 2.52-2.6v-13.04z', fill: 'var(--with-kawaii-fill-5, #5AB4FF)', 'fill-opacity': 0.55, 'fill-rule': 'evenodd', stroke: 'none'}],
  ['path', {d: 'M12.35 19.95l-.15-1.02-.25-.99-.36-1.02-.46-.96-.52-.85-.63-.85-.71-.78-.79-.71-.85-.62-.91-.54-.91-.43-.95-.33-.99-.25-1.02-.15-1.05-.05v3.2c.72 .03 1.43 .1 2.12 .31 2.57 .76 4.6 2.98 5.13 5.61 .1 .49 .13 .98 .15 1.48h3.2l-.05-1.05z', fill: 'var(--with-kawaii-fill-3, #FFF1D2)', 'fill-opacity': 0.55, 'fill-rule': 'evenodd', stroke: 'none', class: 'wm-a'}],
  ['path', {d: 'M1.8 17c.51 .05 1.02 .1 1.51 .29 1.55 .63 2.41 2.08 2.49 3.71h3.4c-.02-.5-.05-.99-.15-1.48-.53-2.63-2.56-4.85-5.13-5.61-.69-.21-1.4-.28-2.12-.31v3.4z', fill: 'var(--with-kawaii-fill-1, #FF6FA5)', 'fill-opacity': 0.55, 'fill-rule': 'evenodd', stroke: 'none', class: 'wm-a'}],
  ['path', {d: 'M1.8 18.48c.04 .32 .06 .64 .17 .95 .36 .97 1.33 1.57 2.35 1.57h1.48c-.08-1.63-.94-3.08-2.49-3.71-.49-.19-1-.24-1.51-.29v1.48z', fill: 'var(--with-kawaii-fill-3, #FFD23A)', 'fill-opacity': 0.72, 'fill-rule': 'evenodd', stroke: 'none', class: 'wm-a'}],
  ['path', {d: 'M1.8 5.6C1.8 4.04 2.84 3 4.4 3L19.6 3C21.16 3 22.2 4.04 22.2 5.6L22.2 18.4C22.2 19.96 21.16 21 19.6 21L4.4 21C2.84 21 1.8 19.96 1.8 18.4Z', 'stroke-width': 1.5, class: 'wm-k'}],
  ['path', {d: 'M1.8 10.4C7.65438 10.4 12.4 15.145620000000001 12.4 21M1.8 13.6C5.88702 13.6 9.200000000000001 16.91298 9.200000000000001 21M1.8 17C4.0092 17 5.8 18.7908 5.8 21', 'stroke-width': 1.3, class: 'wm-a'}],
  ['path', {d: 'M4.6 5.6H7', stroke: 'var(--with-kawaii-shine, #FFFFFF)', 'stroke-width': 0.9, 'stroke-opacity': 0.9, class: 'wm-shine'}],
  ['path', {d: 'M10.4 11.5C10.4 11.21 10.78 10.97 11.25 10.97C11.72 10.97 12.1 11.21 12.1 11.5C12.1 11.79 11.72 12.03 11.25 12.03C10.78 12.03 10.4 11.79 10.4 11.5ZM17.9 11.5C17.9 11.21 18.28 10.97 18.75 10.97C19.22 10.97 19.6 11.21 19.6 11.5C19.6 11.79 19.22 12.03 18.75 12.03C18.28 12.03 17.9 11.79 17.9 11.5Z', fill: 'var(--with-kawaii-blush, #FF6F9C)', 'fill-opacity': 0.5, stroke: 'none'}],
  ['path', {d: 'M14.38 11.03Q15 11.77 15.62 11.03', stroke: 'var(--with-kawaii-face, currentColor)', 'stroke-width': 0.62}],
  ['path', {d: 'M11.72 10.4C11.72 9.91 12.11 9.52 12.6 9.52C13.09 9.52 13.48 9.91 13.48 10.4C13.48 10.89 13.09 11.28 12.6 11.28C12.11 11.28 11.72 10.89 11.72 10.4ZM16.52 10.4C16.52 9.91 16.91 9.52 17.4 9.52C17.89 9.52 18.28 9.91 18.28 10.4C18.28 10.89 17.89 11.28 17.4 11.28C16.91 11.28 16.52 10.89 16.52 10.4Z', fill: 'var(--with-kawaii-face, currentColor)', stroke: 'none'}],
  ['path', {d: 'M12.03 10.09C12.03 9.92 12.17 9.78 12.34 9.78C12.51 9.78 12.64 9.92 12.64 10.09C12.64 10.26 12.51 10.4 12.34 10.4C12.17 10.4 12.03 10.26 12.03 10.09ZM16.83 10.09C16.83 9.92 16.97 9.78 17.14 9.78C17.31 9.78 17.44 9.92 17.44 10.09C17.44 10.26 17.31 10.4 17.14 10.4C16.97 10.4 16.83 10.26 16.83 10.09Z', fill: 'var(--with-kawaii-shine, #FFFFFF)', stroke: 'none', class: 'wm-shine'}],
]
export default function render() {
  return NODES.map(([tag, attrs]) => [tag, { ...attrs }])
}
