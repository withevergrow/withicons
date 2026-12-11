// forge/hand/sketch/lamp-floor.mjs — a pencil floor lamp: clean trapezoid shade with light hatching, one tall straight
// pole, a domed round base and a pull chain, matching the table lamp's voice without the corner spikes.
const r2 = n => Math.round(n * 100) / 100
const ghost = (d, dx, dy, k = 0.012) => d.replace(/(-?\d*\.?\d+)\s+(-?\d*\.?\d+)/g, (_, x, y) =>
  `${r2(+x + dx + (+y - 12) * k)} ${r2(+y + dy - (+x - 12) * k)}`)
const SHADE = 'M9.3 2.55Q12 2.35 14.7 2.5L17.55 8.9Q12 9.15 6.45 8.85L9.4 2.6'
const POLE = 'M12 9.2Q12.15 14.4 11.95 19.4'
const BASE = 'M7.95 21.3Q8.3 19.5 12 19.4Q15.75 19.5 16.1 21.2Q12 21.5 7.9 21.3'
const BODY = SHADE + POLE + BASE
const CHAIN = 'M15.6 9.1Q15.65 10.5 15.6 11.8M15.6 12.3L15.61 12.3'
export default function render() {
  return [
    ['path', { d: 'M8.8 7.8L10.7 4.4M11.2 7.9L13.3 4.1M13.7 7.9L15.2 5.3', 'stroke-width': 0.8, 'stroke-opacity': 0.5, class: 'wm-deco' }],
    ['path', { d: ghost(BODY, 0.3, -0.3), 'stroke-width': 0.5, 'stroke-opacity': 0.5, class: 'wm-k' }],
    ['path', { d: BODY, class: 'wm-k' }],
    ['path', { d: CHAIN, class: 'wm-a' }],
  ]
}
