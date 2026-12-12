// forge/hand/duo/pretzel.mjs: a pretzel knot in one duo-weight stroke, its three loops tinted inside the line (no halo).
const TINT = { fill: 'var(--with-duo, currentColor)', 'fill-opacity': '0.2', stroke: 'none' }
const KNOT = 'M7.75 18.5 C8.75 15.25 10.25 13 12 11.25 C14 9.25 14.25 3.5 17 3.5 C19.75 3.5 21.25 6.25 21 9.5 C20.75 14.75 17 20.5 12 20.5 C7 20.5 3.25 14.75 3 9.5 C2.75 6.25 4.25 3.5 7 3.5 C9.75 3.5 10 9.25 12 11.25 C13.75 13 15.25 15.25 16.25 18.5'
export default function render() {
  return [
    ['path', { d: KNOT + ' Z', ...TINT, 'fill-rule': 'nonzero', class: 'wm-k' }],
    ['path', { d: KNOT, class: 'wm-k' }],
  ]
}
