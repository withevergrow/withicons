// forge/hand/sketch/cable-car.mjs — a gondola hanging from a diagonal haul cable by a hanger, with a second parallel
// cable below to show the span and a rounded cabin with two windows, instead of the table-like generated box.
const r2 = n => Math.round(n * 100) / 100
const ghost = (d, dx, dy, k = 0.012) => d.replace(/(-?\d*\.?\d+)\s+(-?\d*\.?\d+)/g, (_, x, y) =>
  `${r2(+x + dx + (+y - 12) * k)} ${r2(+y + dy - (+x - 12) * k)}`)
const CABLES = 'M1.6 6.1Q12 3.9 22.4 1.9M1.6 9.3Q3.2 9 4.6 8.7M19.4 5.75Q21 5.4 22.4 5.15'
const HANGER = 'M10.9 3.4Q12 2.9 13.1 3Q13.2 3.9 12.95 4.6Q12 4.75 11.05 4.7Q10.8 4 10.9 3.4M12 4.8Q12.1 7.2 12 9.9'
const CABIN = 'M7.1 10Q12 9.8 16.9 9.95Q19 10.1 19.1 12.2L19 18.6Q18.9 20.6 16.9 20.7Q12 20.9 7.1 20.7Q5 20.6 4.95 18.6L5 12.2Q5.05 10.1 7.3 10'
const WINDOWS = 'M6.9 12.2Q9 12.1 11 12.2L11 15.6Q9 15.7 6.9 15.6Q6.8 13.9 6.9 12.2M13 12.2Q15 12.1 17.1 12.2Q17.2 13.9 17.1 15.6Q15 15.7 13 15.6L13 12.2'
const BODY = CABLES + HANGER + CABIN
export default function render() {
  return [
    ['path', { d: 'M7.4 19.1L9 17.6M10.3 19.1L11.9 17.6M13.2 19.1L14.8 17.6', 'stroke-width': 0.8, 'stroke-opacity': 0.5 }],
    ['path', { d: ghost(BODY, 0.3, -0.3), 'stroke-width': 0.5, 'stroke-opacity': 0.5, class: 'wm-k' }],
    ['path', { d: BODY, class: 'wm-k' }],
    ['path', { d: WINDOWS, class: 'wm-a' }],
  ]
}
