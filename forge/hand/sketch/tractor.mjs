// forge/hand/sketch/tractor.mjs — a side-on farm tractor facing right: big rear wheel under a tall windowed cab, a low
// hood with an exhaust stack and a small front wheel, every part separated by clear gaps so it never reads as a truck.
const r2 = n => Math.round(n * 100) / 100
const ghost = (d, dx, dy, k = 0.012) => d.replace(/(-?\d*\.?\d+)\s+(-?\d*\.?\d+)/g, (_, x, y) =>
  `${r2(+x + dx + (+y - 12) * k)} ${r2(+y + dy - (+x - 12) * k)}`)
const ring = (cx, cy, r) => `M${r2(cx + 0.15)} ${r2(cy - r)}C${r2(cx + r * 0.58)} ${r2(cy - r)} ${r2(cx + r)} ${r2(cy - r * 0.55)} ${r2(cx + r)} ${r2(cy)}` +
  `C${r2(cx + r)} ${r2(cy + r * 0.57)} ${r2(cx + r * 0.56)} ${r2(cy + r)} ${r2(cx)} ${r2(cy + r)}C${r2(cx - r * 0.56)} ${r2(cy + r)} ${r2(cx - r)} ${r2(cy + r * 0.56)} ${r2(cx - r)} ${r2(cy)}` +
  `C${r2(cx - r)} ${r2(cy - r * 0.58)} ${r2(cx - r * 0.55)} ${r2(cy - r)} ${r2(cx + 0.45)} ${r2(cy - r + 0.1)}`
const CAB = 'M3.6 10.6Q3.4 6.6 3.7 3.6Q3.8 2.6 4.8 2.6Q7.6 2.5 9.6 2.65Q10.4 2.7 10.6 3.5L11.6 10.6'
const HOOD = 'M11.6 10.6Q15.6 10.35 19.6 10.5Q21 10.6 21 11.9L21 14.2Q16.5 14.4 12.4 14.2'
const BODY = CAB + HOOD + ring(7.25, 16.75, 4.4) + ring(18.5, 18.75, 2.4)
const WINDOW = 'M5.6 4.6Q7.4 4.5 8.7 4.6L9.4 8.5Q7.5 8.6 5.6 8.5Q5.5 6.5 5.6 4.6'
const STACK = 'M15.6 10.3Q15.7 7.8 15.6 5.6M14.9 5.5Q15.6 5.35 16.3 5.5'
const HUBS = ring(7.25, 16.75, 1.15) + 'M18.5 18.75L18.51 18.75'
export default function render() {
  return [
    ['path', { d: 'M13.6 13.3L15.3 11.6M16.4 13.3L18.1 11.6M18.9 13.3L20.2 12', 'stroke-width': 0.8, 'stroke-opacity': 0.5 }],
    ['path', { d: ghost(BODY, 0.3, -0.3), 'stroke-width': 0.5, 'stroke-opacity': 0.5, class: 'wm-k' }],
    ['path', { d: BODY, class: 'wm-k' }],
    ['path', { d: WINDOW + STACK + HUBS, class: 'wm-a' }],
  ]
}
