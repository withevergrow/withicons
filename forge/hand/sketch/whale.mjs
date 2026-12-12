// forge/hand/sketch/whale.mjs — a long side-on whale facing left: rounded head, flat belly line, a back that tapers to
// a raised forked tail fluke, an eye, a mouth line and a two-plume spout, in the dolphin's slim proportions.
const r2 = n => Math.round(n * 100) / 100
const ghost = (d, dx, dy, k = 0.012) => d.replace(/(-?\d*\.?\d+)\s+(-?\d*\.?\d+)/g, (_, x, y) =>
  `${r2(+x + dx + (+y - 12) * k)} ${r2(+y + dy - (+x - 12) * k)}`)
const BODY = 'M2.3 15.4C2.2 12.4 4.6 10.3 8.6 10.2C12.8 10.1 15.6 11.6 18 13.3' +
  'Q19.4 11.9 20.1 9.2Q21.1 11.3 22.4 11.4Q21.6 13.9 19.2 15.1' +
  'Q17.9 17.9 14 18.1L6.2 18.1C3.8 18.1 2.4 17.1 2.3 15.4'
const MOUTH = 'M2.6 15.6Q4.6 15.9 6.6 15.4'
const EYE = 'M6.5 13.3L6.51 13.3'
const SPOUT = 'M7.6 9.1Q7.75 7.4 7.6 5.8M7.6 5.8Q6.6 4.2 4.9 4.5M7.6 5.8Q8.6 4.2 10.3 4.5'
export default function render() {
  return [
    ['path', { d: 'M9.8 17L11.3 15.6M12.4 17L13.9 15.6M15 16.8L16.2 15.7', 'stroke-width': 0.8, 'stroke-opacity': 0.5 }],
    ['path', { d: ghost(BODY, 0.3, -0.3), 'stroke-width': 0.5, 'stroke-opacity': 0.5, class: 'wm-k' }],
    ['path', { d: BODY, class: 'wm-k' }],
    ['path', { d: MOUTH + EYE, class: 'wm-a' }],
    ['path', { d: SPOUT, class: 'wm-s' }],
  ]
}
