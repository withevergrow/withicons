// forge/hand/sketch/rat.mjs — a side-on rat facing left: pointed snout with a nose dot, round ear, eye, arched back,
// two small feet and a long curling tail, replacing the shoe-like generated blob.
const r2 = n => Math.round(n * 100) / 100
const ghost = (d, dx, dy, k = 0.012) => d.replace(/(-?\d*\.?\d+)\s+(-?\d*\.?\d+)/g, (_, x, y) =>
  `${r2(+x + dx + (+y - 12) * k)} ${r2(+y + dy - (+x - 12) * k)}`)
const BODY = 'M2.4 15.9C4.4 13.9 6.4 11 10.6 10.4C15.1 9.8 18.2 12.4 18.2 15.4Q18.1 17.2 16.2 17.3L6.6 17.3Q4.2 17.2 2.4 15.9'
const EAR = 'M8.2 11.2Q7.4 9.2 8.6 8.1Q10.1 7.1 11.3 8.3Q12 9.1 11.6 10.4'
const FEET = 'M7.4 17.4L6.9 18.9M14.2 17.4L14.6 18.9'
const TAIL = 'M18 16.4C20.4 17.3 21.9 16.3 21.9 14.3C21.9 12.4 20.6 11.5 19.4 11.9'
const FACE = 'M6.4 13.9L6.41 13.9M2.3 15.9L2.31 15.9'
export default function render() {
  return [
    ['path', { d: 'M11.4 16.2L13 14.6M14 16.2L15.7 14.5M16.4 16L17.3 15.1', 'stroke-width': 0.8, 'stroke-opacity': 0.5 }],
    ['path', { d: ghost(BODY + EAR, 0.3, -0.3), 'stroke-width': 0.5, 'stroke-opacity': 0.5, class: 'wm-k' }],
    ['path', { d: BODY + EAR + FEET + TAIL + FACE, class: 'wm-k' }],
  ]
}
