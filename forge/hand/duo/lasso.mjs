// forge/hand/duo/lasso.mjs: a lasso rope: one thick tinted rope loop (two rails) closed by an accent honda knot, with the rope's tail trailing down to the lower left.
const TINT = { fill: 'var(--with-duo, currentColor)', 'fill-opacity': '0.2', stroke: 'none' }
const ACC = 'var(--with-duo-accent, currentColor)'
const OUT = 'M21.75 8.5 C21.75 11.75 17.5 14.25 12.5 14.25 C7.5 14.25 3.25 11.75 3.25 8.5 C3.25 5.25 7.5 2.75 12.5 2.75 C17.5 2.75 21.75 5.25 21.75 8.5 Z'
const IN = 'M18.25 8.5 C18.25 10.25 15.75 11.25 12.5 11.25 C9.25 11.25 6.75 10.25 6.75 8.5 C6.75 6.75 9.25 5.75 12.5 5.75 C15.75 5.75 18.25 6.75 18.25 8.5 Z'
const KNOT = 'M8.75 13.5 A1.75 1.75 0 1 1 5.25 13.5 A1.75 1.75 0 1 1 8.75 13.5 Z'
export default function render() {
  return [
    ['path', { d: OUT + ' ' + IN, ...TINT, 'fill-rule': 'evenodd', class: 'wm-k' }],
    ['path', { d: OUT, class: 'wm-k' }],
    ['path', { d: IN, class: 'wm-k' }],
    ['path', { d: 'M6.25 15.25 C5.5 17 6.5 18.25 7.5 19 C8.5 19.75 8 21.5 6.25 21.5 H3', class: 'wm-k' }],
    ['path', { d: KNOT, fill: 'currentColor', stroke: 'none', class: 'wm-a' }],
    ['path', { d: KNOT, stroke: ACC, class: 'wm-a' }],
  ]
}
