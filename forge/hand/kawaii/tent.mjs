// forge/hand/kawaii/tent.mjs: a pitched orange tent: crossed poles, cream stripes and a lantern glowing inside
// Painted back to front; overlaps are already cut away, so the translucent pastels never show a line through.
const NODES = [
  ['path', {d: 'M11.85 3.42l-1.65-2.02M12.15 3.42l1.65-2.02', 'stroke-width': 1.45, class: 'wm-k'}],
  ['path', {d: 'M12 6.4l-4.8 14.2c.3 0 .6 0 .9 0h-.05v-.07l3.81-10.16c.12-.31 0 0 .14-.16 .14 .16 .02-.15 .14 .16l3.83 10.16v.04l-.07 .03c.3 0 .6 0 .9 0l-4.8-14.2zM12.4 3.7c-.14-.14-.1-.21-.28-.29-.22-.1-.42 .12-.52 .29l-9.2 16.2c-.18 .32-.14 .7 .32 .7h1.88l5.31-13.92 1.18-2.08h1.82l1.18 2.08 5.31 13.92h1.96c.4-.01 .38-.45 .24-.7l-9.2-16.2z', fill: 'var(--with-kawaii-fill-2, #FF8A2B)', 'fill-opacity': 0.75, 'fill-rule': 'evenodd', stroke: 'none'}],
  ['path', {d: 'M14.09 6.68l-1.18-2.08h-1.82l-1.18 2.08-5.31 13.92h2.6l4.8-14.2 4.8 14.2h2.6l-5.31-13.92z', fill: 'var(--with-kawaii-fill-3, #FFF1D2)', 'fill-opacity': 0.55, 'fill-rule': 'evenodd', stroke: 'none'}],
  ['path', {d: 'M11.6 3.7C11.84 3.28 12.16 3.28 12.4 3.7L21.6 19.9C21.84 20.32 21.68 20.6 21.2 20.6L2.8 20.6C2.32 20.6 2.16 20.32 2.4 19.9Z', 'stroke-width': 1.5, class: 'wm-k'}],
  ['path', {d: 'M11.86 10.37C11.94 10.15 12.06 10.15 12.14 10.37L15.96 20.51C15.99 20.56 15.96 20.6 15.9 20.6L8.1 20.6C8.04 20.6 8.01 20.56 8.04 20.51ZM10.5 17.2C10.5 16.37 11.17 15.7 12 15.7C12.83 15.7 13.5 16.37 13.5 17.2C13.5 18.03 12.83 18.7 12 18.7C11.17 18.7 10.5 18.03 10.5 17.2Z', fill: 'var(--with-kawaii-fill-6, #6C5FA8)', 'fill-opacity': 0.66, 'fill-rule': 'evenodd', stroke: 'none', class: 'wm-a'}],
  ['path', {d: 'M10.5 17.2C10.5 16.37 11.17 15.7 12 15.7C12.83 15.7 13.5 16.37 13.5 17.2C13.5 18.03 12.83 18.7 12 18.7C11.17 18.7 10.5 18.03 10.5 17.2Z', fill: 'var(--with-kawaii-fill-3, #FFD23A)', 'fill-opacity': 0.72, stroke: 'none', class: 'wm-a'}],
  ['path', {d: 'M11.86 10.37C11.94 10.15 12.06 10.15 12.14 10.37L15.96 20.51C15.99 20.56 15.96 20.6 15.9 20.6L8.1 20.6C8.04 20.6 8.01 20.56 8.04 20.51Z', 'stroke-width': 1.35, class: 'wm-a'}],
  ['path', {d: 'M1.2 20.8H22.8', 'stroke-width': 1.55, class: 'wm-k'}],
]
export default function render() {
  return NODES.map(([tag, attrs]) => [tag, { ...attrs }])
}
