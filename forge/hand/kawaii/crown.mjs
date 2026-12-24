// forge/hand/kawaii/crown.mjs: a plump gold crown with ball tips, three jewels on its band and a royal smile
// Painted back to front; overlaps are already cut away, so the translucent pastels never show a line through.
const NODES = [
  ['path', {d: 'M3.18 17.6l-.9-8.99c.43 .09 .6 .09 1.03 0l3.52 2.58c.32 .23 .73 .16 .95-.17l3.58-5.44c.5 .14 .78 .14 1.28 0l3.58 5.44c.22 .33 .63 .4 .95 .17l3.52-2.58c.43 .09 .6 .09 1.03 0l-.9 8.99h-17.64z', fill: 'var(--with-kawaii-fill-3, #FFB92E)', 'fill-opacity': 0.8, 'fill-rule': 'evenodd', stroke: 'none'}],
  ['path', {d: 'M3.18 17.6l.13 1.28c.06 .54 .57 .92 1.09 .92h15.35c.46-.01 .9-.49 .94-.92l.13-1.28h-17.64z', fill: 'var(--with-kawaii-fill-1, #FF4F5E)', 'fill-opacity': 0.72, 'fill-rule': 'evenodd', stroke: 'none'}],
  ['path', {d: 'M21.72 8.62l-1.03 10.28c-.02 .12-.06 .24-.12 .35-.19 .34-.58 .55-.97 .55h-15.2c-.54 0-1.04-.39-1.09-.95l-1.03-10.23M3.35 8.64l3.52 2.58c.08 .06 .19 .09 .29 .11 .25 .03 .49-.11 .62-.31l3.55-5.4M12.67 5.62l3.55 5.4c.13 .2 .37 .34 .62 .31 .1-.02 .21-.05 .29-.11l3.52-2.58', 'stroke-width': 1.5, class: 'wm-k'}],
  ['path', {d: 'M3.2 17.2H20.8', 'stroke-width': 1.2, class: 'wm-k'}],
  ['path', {d: 'M1.3 7.2C1.3 6.37 1.97 5.7 2.8 5.7C3.63 5.7 4.3 6.37 4.3 7.2C4.3 8.03 3.63 8.7 2.8 8.7C1.97 8.7 1.3 8.03 1.3 7.2Z', fill: 'var(--with-kawaii-fill-1, #FF6FA5)', 'fill-opacity': 0.55, 'stroke-width': 1.2, class: 'wm-k'}],
  ['path', {d: 'M10.3 4C10.3 3.06 11.06 2.3 12 2.3C12.94 2.3 13.7 3.06 13.7 4C13.7 4.94 12.94 5.7 12 5.7C11.06 5.7 10.3 4.94 10.3 4Z', fill: 'var(--with-kawaii-fill-5, #5AB4FF)', 'fill-opacity': 0.55, 'stroke-width': 1.2, class: 'wm-k'}],
  ['path', {d: 'M19.7 7.2C19.7 6.37 20.37 5.7 21.2 5.7C22.03 5.7 22.7 6.37 22.7 7.2C22.7 8.03 22.03 8.7 21.2 8.7C20.37 8.7 19.7 8.03 19.7 7.2Z', fill: 'var(--with-kawaii-fill-1, #FF6FA5)', 'fill-opacity': 0.55, 'stroke-width': 1.2, class: 'wm-k'}],
  ['path', {d: 'M7.25 14.3C7.25 14.01 7.63 13.77 8.1 13.77C8.57 13.77 8.95 14.01 8.95 14.3C8.95 14.59 8.57 14.83 8.1 14.83C7.63 14.83 7.25 14.59 7.25 14.3ZM15.05 14.3C15.05 14.01 15.43 13.77 15.9 13.77C16.37 13.77 16.75 14.01 16.75 14.3C16.75 14.59 16.37 14.83 15.9 14.83C15.43 14.83 15.05 14.59 15.05 14.3Z', fill: 'var(--with-kawaii-blush, #FF6F9C)', 'fill-opacity': 0.5, stroke: 'none'}],
  ['path', {d: 'M11.38 13.83Q12 14.57 12.62 13.83', stroke: 'var(--with-kawaii-face, currentColor)', 'stroke-width': 0.62}],
  ['path', {d: 'M8.65 13.2C8.65 12.73 9.03 12.35 9.5 12.35C9.97 12.35 10.35 12.73 10.35 13.2C10.35 13.67 9.97 14.05 9.5 14.05C9.03 14.05 8.65 13.67 8.65 13.2ZM13.65 13.2C13.65 12.73 14.03 12.35 14.5 12.35C14.97 12.35 15.35 12.73 15.35 13.2C15.35 13.67 14.97 14.05 14.5 14.05C14.03 14.05 13.65 13.67 13.65 13.2Z', fill: 'var(--with-kawaii-face, currentColor)', stroke: 'none'}],
  ['path', {d: 'M8.95 12.9C8.95 12.74 9.08 12.61 9.24 12.61C9.41 12.61 9.54 12.74 9.54 12.9C9.54 13.07 9.41 13.2 9.24 13.2C9.08 13.2 8.95 13.07 8.95 12.9ZM13.95 12.9C13.95 12.74 14.08 12.61 14.25 12.61C14.41 12.61 14.54 12.74 14.54 12.9C14.54 13.07 14.41 13.2 14.25 13.2C14.08 13.2 13.95 13.07 13.95 12.9Z', fill: 'var(--with-kawaii-shine, #FFFFFF)', stroke: 'none', class: 'wm-shine'}],
]
export default function render() {
  return NODES.map(([tag, attrs]) => [tag, { ...attrs }])
}
