// forge/hand/sketch/tram-front.mjs — a tram seen head-on: dome-topped body with a wide windscreen, two round headlights,
// a folded pantograph arm on the roof and a rail line below, replacing the boxy robot-like generated front.
const r2 = n => Math.round(n * 100) / 100
const ghost = (d, dx, dy, k = 0.012) => d.replace(/(-?\d*\.?\d+)\s+(-?\d*\.?\d+)/g, (_, x, y) =>
  `${r2(+x + dx + (+y - 12) * k)} ${r2(+y + dy - (+x - 12) * k)}`)
const ring = (cx, cy, r) => `M${r2(cx + 0.1)} ${r2(cy - r)}C${r2(cx + r * 0.6)} ${r2(cy - r)} ${r2(cx + r)} ${r2(cy - r * 0.55)} ${r2(cx + r)} ${r2(cy)}` +
  `C${r2(cx + r)} ${r2(cy + r * 0.57)} ${r2(cx + r * 0.56)} ${r2(cy + r)} ${r2(cx)} ${r2(cy + r)}C${r2(cx - r * 0.56)} ${r2(cy + r)} ${r2(cx - r)} ${r2(cy + r * 0.56)} ${r2(cx - r)} ${r2(cy)}` +
  `C${r2(cx - r)} ${r2(cy - r * 0.6)} ${r2(cx - r * 0.5)} ${r2(cy - r)} ${r2(cx + 0.3)} ${r2(cy - r + 0.08)}`
const BODY = 'M12 6.6C16.2 6.6 18.9 7.6 19 10.4L19 17.6Q18.95 19.4 17.1 19.45Q12 19.6 6.9 19.45Q5.05 19.4 5 17.6L5 10.4C5.1 7.6 7.8 6.55 12.3 6.65'
const RAIL = 'M2.6 21.6Q12 21.4 21.4 21.6M8 19.6L7.6 21.5M16 19.6L16.4 21.5'
const PANTO = 'M10.4 6.5L13.4 4.5L10.6 2.6M8.4 2.4Q11 2.25 13.6 2.4'
const SCREEN = 'M7.9 9.1Q12 8.8 16.1 9.1Q17.1 9.2 17.05 10.2L17 12.6Q12 12.9 7 12.6L6.95 10.2Q6.95 9.2 7.9 9.1'
const LIGHTS = ring(8.5, 16.1, 1.05) + ring(15.5, 16.1, 1.05)
export default function render() {
  return [
    ['path', { d: 'M13.4 12L15.4 10M15.5 11.9L16.5 10.9', 'stroke-width': 0.8, 'stroke-opacity': 0.5 }],
    ['path', { d: ghost(BODY + RAIL, 0.3, -0.3), 'stroke-width': 0.5, 'stroke-opacity': 0.5, class: 'wm-k' }],
    ['path', { d: BODY + RAIL + PANTO, class: 'wm-k' }],
    ['path', { d: SCREEN + LIGHTS, class: 'wm-a' }],
  ]
}
