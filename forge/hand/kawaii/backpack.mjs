// forge/hand/kawaii/backpack.mjs: a red school backpack: grab loop, yellow flap with a buckle, front pocket and side pouches
// Painted back to front; overlaps are already cut away, so the translucent pastels never show a line through.
const NODES = [
  ['path', {d: 'M9.4 3.83v-1.24c.02-.16 .12-.37 .2-.51 .3-.59 .96-.89 1.6-.88h1.93c.11 .02 .21 .08 .32 .11 .65 .17 1.15 .8 1.15 1.49v1.03', 'stroke-width': 1.5, class: 'wm-a'}],
  ['path', {d: 'M4.2 12.6c-.38 0-.81-.05-1.19 .03-.87 .19-1.41 .88-1.41 1.77v4c0 .71 .37 1.38 1.04 1.65 .15 .06 .35 .14 .52 .14h1.11c-.03-.18-.07-.39-.07-.59v-7z', fill: 'var(--with-kawaii-fill-2, #FF8A2B)', 'fill-opacity': 0.75, 'fill-rule': 'evenodd', stroke: 'none'}],
  ['path', {d: 'M4.22 20.2l-1.16-.03c-.19 0-.41-.11-.57-.19-.58-.3-.89-.93-.89-1.58v-4.1c0-.86 .72-1.68 1.6-1.69h.96', 'stroke-width': 1.4, class: 'wm-k'}],
  ['path', {d: 'M19.73 20.2c.03-.19 .07-.4 .07-.6v-7h1.04c.88 .02 1.56 .88 1.56 1.72v4.16c0 .64-.37 1.25-.94 1.53-.16 .07-.37 .17-.55 .17h-1.18z', fill: 'var(--with-kawaii-fill-2, #FF8A2B)', 'fill-opacity': 0.75, 'fill-rule': 'evenodd', stroke: 'none'}],
  ['path', {d: 'M19.84 12.6h.96c.88 .02 1.6 .84 1.6 1.7v4.1c0 .65-.31 1.28-.89 1.58-.16 .08-.38 .19-.57 .19l-1.16 .03', 'stroke-width': 1.4, class: 'wm-k'}],
  ['path', {d: 'M4.2 10.4C4.2 6.2 7 3.6 12 3.6C17 3.6 19.8 6.2 19.8 10.4V19.6C19.8 21 18.8 22 17.4 22H6.6C5.2 22 4.2 21 4.2 19.6ZM6.8 16.2C6.8 15.24 7.44 14.6 8.4 14.6L15.6 14.6C16.56 14.6 17.2 15.24 17.2 16.2L17.2 20.4C17.2 21.36 16.56 22 15.6 22L8.4 22C7.44 22 6.8 21.36 6.8 20.4Z', fill: 'var(--with-kawaii-fill-1, #FF4F5E)', 'fill-opacity': 0.72, 'fill-rule': 'evenodd', stroke: 'none'}],
  ['path', {d: 'M4.2 10.4C4.2 6.2 7 3.6 12 3.6C17 3.6 19.8 6.2 19.8 10.4V19.6C19.8 21 18.8 22 17.4 22H6.6C5.2 22 4.2 21 4.2 19.6Z', 'stroke-width': 1.5, class: 'wm-k'}],
  ['path', {d: 'M6.8 16.2C6.8 15.24 7.44 14.6 8.4 14.6L15.6 14.6C16.56 14.6 17.2 15.24 17.2 16.2L17.2 20.4C17.2 21.36 16.56 22 15.6 22L8.4 22C7.44 22 6.8 21.36 6.8 20.4Z', fill: 'var(--with-kawaii-fill-3, #FFB92E)', 'fill-opacity': 0.8, 'stroke-width': 1.35, class: 'wm-a'}],
  ['path', {d: 'M7.2 16.9H16.8M12 17.1V18.6', 'stroke-width': 1.1, class: 'wm-a'}],
  ['path', {d: 'M6.4 9.4Q6.8 7 9 6', stroke: 'var(--with-kawaii-shine, #FFFFFF)', 'stroke-width': 0.85, 'stroke-opacity': 0.9, class: 'wm-shine'}],
  ['path', {d: 'M11.38 10.43Q12 11.17 12.62 10.43', stroke: 'var(--with-kawaii-face, currentColor)', 'stroke-width': 0.62}],
  ['path', {d: 'M8.28 9.8C8.28 9.29 8.69 8.88 9.2 8.88C9.71 8.88 10.12 9.29 10.12 9.8C10.12 10.31 9.71 10.72 9.2 10.72C8.69 10.72 8.28 10.31 8.28 9.8ZM13.88 9.8C13.88 9.29 14.29 8.88 14.8 8.88C15.31 8.88 15.72 9.29 15.72 9.8C15.72 10.31 15.31 10.72 14.8 10.72C14.29 10.72 13.88 10.31 13.88 9.8Z', fill: 'var(--with-kawaii-face, currentColor)', stroke: 'none'}],
  ['path', {d: 'M8.6 9.48C8.6 9.3 8.75 9.16 8.92 9.16C9.1 9.16 9.25 9.3 9.25 9.48C9.25 9.66 9.1 9.8 8.92 9.8C8.75 9.8 8.6 9.66 8.6 9.48ZM14.2 9.48C14.2 9.3 14.35 9.16 14.52 9.16C14.7 9.16 14.85 9.3 14.85 9.48C14.85 9.66 14.7 9.8 14.52 9.8C14.35 9.8 14.2 9.66 14.2 9.48Z', fill: 'var(--with-kawaii-shine, #FFFFFF)', stroke: 'none', class: 'wm-shine'}],
  ['path', {d: 'M6.85 11.3C6.85 10.97 7.28 10.7 7.8 10.7C8.32 10.7 8.75 10.97 8.75 11.3C8.75 11.63 8.32 11.9 7.8 11.9C7.28 11.9 6.85 11.63 6.85 11.3ZM15.25 11.3C15.25 10.97 15.68 10.7 16.2 10.7C16.72 10.7 17.15 10.97 17.15 11.3C17.15 11.63 16.72 11.9 16.2 11.9C15.68 11.9 15.25 11.63 15.25 11.3Z', fill: 'var(--with-kawaii-shine, #FFFFFF)', 'fill-opacity': 0.36, stroke: 'none'}],
]
export default function render() {
  return NODES.map(([tag, attrs]) => [tag, { ...attrs }])
}
