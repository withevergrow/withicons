// forge/hand/suite/coffin.mjs — a classic six-sided coffin with broad shoulders, a raised light lid panel set into the
// blue body and a white cross on the lid; the generated drawing's narrow foot made it read as a shield or a pen holder.
import { col } from '../../styles/_suite-core.mjs'

const NAME = 'coffin'
const id = n => `wg-suite-${NAME}-${n}`
const url = n => `url(#${id(n)})`
const stop = (offset, role, op) => ['stop', op == null ? { offset, 'stop-color': col(role) } : { offset, 'stop-color': col(role), 'stop-opacity': op }]
const lin = (n, x1, y1, x2, y2, stops) => ['linearGradient', { id: id(n), x1, y1, x2, y2, gradientUnits: 'userSpaceOnUse' }, stops]
const r2 = v => Math.round(v * 100) / 100

// polygon with every corner rounded by a quadratic of radius-ish r
const roundPoly = (P, r, dy = 0) => {
  const n = P.length, seg = []
  for (let i = 0; i < n; i++) {
    const a = P[(i + n - 1) % n], v = P[i], b = P[(i + 1) % n]
    const la = Math.hypot(a[0] - v[0], a[1] - v[1]), lb = Math.hypot(b[0] - v[0], b[1] - v[1])
    const ka = Math.min(r, la / 2) / la, kb = Math.min(r, lb / 2) / lb
    const p0 = [v[0] + (a[0] - v[0]) * ka, v[1] + (a[1] - v[1]) * ka], p1 = [v[0] + (b[0] - v[0]) * kb, v[1] + (b[1] - v[1]) * kb]
    seg.push(`${i ? 'L' : 'M'}${r2(p0[0])} ${r2(p0[1] + dy)}Q${r2(v[0])} ${r2(v[1] + dy)} ${r2(p1[0])} ${r2(p1[1] + dy)}`)
  }
  return seg.join('') + 'Z'
}

const BODY = [[9, 1.75], [15, 1.75], [19.75, 7.25], [15.75, 22.25], [8.25, 22.25], [4.25, 7.25]]
const LID = [[9.95, 3.75], [14.05, 3.75], [17.5, 7.6], [14.3, 20.25], [9.7, 20.25], [6.5, 7.6]]

export default function render() {
  return [
    ['defs', {}, [
      lin(0, 0, -40, 0, 80, [stop(0, 'c1'), stop(1, 'shadow')]),
      lin(1, 4.5, 1.75, 19.5, 22.25, [stop(0, 'shine', 0.3), stop(0.5, 'shine', 0), stop(0.5, 'shadow', 0), stop(1, 'shadow', 0.24)]),
      lin(2, 6.75, 3.75, 17.25, 20.25, [stop(0, 'shine', 0.22), stop(1, 'shadow', 0.12)]),
    ]],
    ['path', { d: roundPoly(BODY, 1.4, 0.6), fill: url(0), class: 'wm-shadow' }],
    ['path', { d: roundPoly(BODY, 1.4), fill: col('c1'), class: 'wm-k' }],
    ['path', { d: roundPoly(BODY, 1.4), fill: url(1), class: 'wm-k' }],
    // raised lid panel: a lighter blue plane with its own soft sheen
    ['path', { d: roundPoly(LID, 0.9), fill: col('c4'), 'fill-opacity': 0.5, class: 'wm-k' }],
    ['path', { d: roundPoly(LID, 0.9), fill: url(2), class: 'wm-k' }],
    // lid highlight along the upper left bevel
    ['path', { d: 'M5.9 6.6L8.4 3.35', stroke: col('shine'), 'stroke-width': 0.9, 'stroke-linecap': 'round', 'stroke-opacity': 0.75, class: 'wm-shine' }],
    // cross
    ['path', { d: 'M12 6.75V15.25M9.25 9.5H14.75', stroke: col('edge'), 'stroke-width': 1.75, 'stroke-linecap': 'round', class: 'wm-a' }],
  ]
}
