// forge/hand/suite/cookie.mjs — a round blue cookie with a big three-scallop bite out of its upper right, dark chocolate
// chips scattered over the face and two crumbs by the bite; the generated drawing's tiny bite read as a moon.
import { col } from '../../styles/_suite-core.mjs'

const NAME = 'cookie'
const id = n => `wg-suite-${NAME}-${n}`
const url = n => `url(#${id(n)})`
const stop = (offset, role, op) => ['stop', op == null ? { offset, 'stop-color': col(role) } : { offset, 'stop-color': col(role), 'stop-opacity': op }]
const lin = (n, x1, y1, x2, y2, stops) => ['linearGradient', { id: id(n), x1, y1, x2, y2, gradientUnits: 'userSpaceOnUse' }, stops]
const r2 = v => Math.round(v * 100) / 100

const CX = 11.5, CY = 12.5, R = 9.5
const A0 = -95, A1 = 0, N = 3 // bite runs from A0 to A1 degrees
const pt = (deg, dy) => [r2(CX + R * Math.cos(deg * Math.PI / 180)), r2(CY + dy + R * Math.sin(deg * Math.PI / 180))]
const body = (dy = 0) => {
  const s = pt(A1, dy), e = pt(A0, dy)
  let d = `M${s[0]} ${s[1]}A${R} ${R} 0 1 1 ${e[0]} ${e[1]}`
  for (let i = 1; i <= N; i++) {
    const a = pt(A0 + ((A1 - A0) * (i - 1)) / N, dy), b = pt(A0 + ((A1 - A0) * i) / N, dy)
    const rr = r2(Math.hypot(b[0] - a[0], b[1] - a[1]) * 0.56)
    d += `A${rr} ${rr} 0 0 0 ${b[0]} ${b[1]}`
  }
  return d + 'Z'
}
// a chip: a soft rounded blob around (x, y)
const chip = (x, y, s) => `M${r2(x - s)} ${r2(y + 0.2 * s)}C${r2(x - s)} ${r2(y - 0.8 * s)} ${r2(x + 0.3 * s)} ${r2(y - 1.05 * s)} ${r2(x + 0.85 * s)} ${r2(y - 0.45 * s)}C${r2(x + 1.3 * s)} ${r2(y + 0.05 * s)} ${r2(x + 0.7 * s)} ${r2(y + 1 * s)} ${r2(x - 0.05 * s)} ${r2(y + 0.95 * s)}C${r2(x - 0.6 * s)} ${r2(y + 0.92 * s)} ${r2(x - s)} ${r2(y + 0.7 * s)} ${r2(x - s)} ${r2(y + 0.2 * s)}Z`
const CHIPS = [[7.25, 8.25, 1.35], [12.25, 10.75, 1.2], [6.5, 14.25, 1.25], [11, 17.25, 1.35], [16.25, 15, 1.3], [15.75, 9.75, 0.85]]

export default function render() {
  return [
    ['defs', {}, [
      lin(0, 0, -40, 0, 80, [stop(0, 'c1'), stop(1, 'shadow')]),
      lin(1, 2, 3, 21, 22, [stop(0, 'shine', 0.3), stop(0.5, 'shine', 0), stop(0.5, 'shadow', 0), stop(1, 'shadow', 0.24)]),
    ]],
    ['path', { d: body(0.6), fill: url(0), class: 'wm-shadow' }],
    ['path', { d: body(), fill: col('c1'), class: 'wm-k' }],
    ['path', { d: body(), fill: url(1), class: 'wm-k' }],
    ['path', { d: CHIPS.map(c => chip(...c)).join(''), fill: col('shadow'), 'fill-opacity': 0.85, class: 'wm-a' }],
    ['path', { d: 'M5.5 9A7.25 7.25 0 0 1 8 5.6', stroke: col('shine'), 'stroke-width': 1, 'stroke-linecap': 'round', 'stroke-opacity': 0.5, class: 'wm-shine' }],
    // crumbs by the bite
    ['circle', { cx: 20.5, cy: 3.5, r: 0.75, fill: col('c1'), class: 'wm-deco' }],
    ['circle', { cx: 22, cy: 6.25, r: 0.55, fill: col('c1'), class: 'wm-deco' }],
  ]
}
