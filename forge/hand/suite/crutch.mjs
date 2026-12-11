// forge/hand/suite/crutch.mjs — an underarm crutch leaning on the diagonal: a curved violet pad on top, twin blue rails with a violet hand grip between them, one lighter tube below with adjustment holes, and a rubber tip; the generated drawing was a plunger-like T.
import { col } from '../../styles/_suite-core.mjs'

const NAME = 'crutch'
const id = n => `wg-suite-${NAME}-${n}`
const url = n => `url(#${id(n)})`
const stop = (offset, role, op) => ['stop', op == null ? { offset, 'stop-color': col(role) } : { offset, 'stop-color': col(role), 'stop-opacity': op }]
const lin = (n, x1, y1, x2, y2, stops) => ['linearGradient', { id: id(n), x1, y1, x2, y2, gradientUnits: 'userSpaceOnUse' }, stops]
const lipG = (n, role) => lin(n, 0, -40, 0, 80, [stop(0, role), stop(1, 'shadow')])
const sheenG = (n, x1, y1, x2, y2) => lin(n, x1, y1, x2, y2, [stop(0, 'shine', 0.3), stop(0.5, 'shine', 0), stop(0.5, 'shadow', 0), stop(1, 'shadow', 0.24)])
// shift an absolute path down by dy (for the depth lip)
const NY = { M: [1], L: [1], T: [1], H: [], V: [0], C: [1, 3, 5], S: [1, 3], Q: [1, 3], A: [6], Z: [] }
const NN = { M: 2, L: 2, T: 2, H: 1, V: 1, C: 6, S: 4, Q: 4, A: 7, Z: 0 }
const down = (d, dy = 0.6) => d.replace(/([MLTHVCSQAZ])([^MLTHVCSQAZ]*)/g, (m, c, a) => {
  const v = (a.match(/-?(?:\d+\.?\d*|\.\d+)/g) || []).map(Number)
  if (NN[c]) for (let i = 0; i < v.length; i++) if (NY[c].includes(i % NN[c])) v[i] = Math.round((v[i] + dy) * 100) / 100
  return c + v.join(' ')
})
const r2 = v => Math.round(v * 100) / 100
// one suite plane: deep lip just below, the hue, then the sheen
const plane = (d, role, lip, sheen, cls = 'wm-k') => [
  ['path', { d: down(d), fill: url(lip), class: cls === 'wm-k' ? 'wm-shadow' : cls }],
  ['path', { d, fill: col(role), class: cls }],
  ['path', { d, fill: url(sheen), class: cls }],
]

const O = [8.25, 3.25], Dv = [0.292, 0.956], Nv = [0.956, -0.292]
const P = (sAlong, off) => [r2(O[0] + Dv[0] * sAlong + Nv[0] * off), r2(O[1] + Dv[1] * sAlong + Nv[1] * off)]
const s = p => `${p[0]} ${p[1]}`
const PAD = `M${s(P(0.6, -3.4))}Q${s(P(-1.2, 0))} ${s(P(0.6, 3.4))}`
const RAILS = `M${s(P(1.5, -2.6))}L${s(P(10, -0.55))}M${s(P(1.5, 2.6))}L${s(P(10, 0.55))}`
const GRIP = `M${s(P(6, -2.2))}L${s(P(6, 2.2))}`
const TUBE = `M${s(P(10, 0))}L${s(P(16.5, 0))}`
const TIP = `M${s(P(16.25, 0))}L${s(P(18.25, 0))}`
const HOLES = [12, 13.5, 15].map(t => P(t, 0))

export default function render() {
  return [
    ['defs', {}, [lipG(0, 'c1'), sheenG(1, 4, 2, 16, 22)]],
    ['path', { d: down(RAILS), stroke: url(0), 'stroke-width': 1.5, 'stroke-linecap': 'round', class: 'wm-shadow' }],
    ['path', { d: RAILS, stroke: col('c1'), 'stroke-width': 1.5, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', { d: down(TUBE), stroke: url(0), 'stroke-width': 2, 'stroke-linecap': 'round', class: 'wm-shadow' }],
    ['path', { d: TUBE, stroke: col('c4'), 'stroke-width': 2, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', { d: `M${s(P(9.5, 0))}L${s(P(10.75, 0))}`, stroke: col('c1'), 'stroke-width': 2.4, 'stroke-linecap': 'round', class: 'wm-k' }],
    ...HOLES.map(p => ['circle', { cx: p[0], cy: p[1], r: 0.35, fill: col('edge'), class: 'wm-k' }]),
    ['path', { d: TIP, stroke: col('c2'), 'stroke-width': 2.75, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', { d: GRIP, stroke: col('c2'), 'stroke-width': 1.75, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', { d: down(PAD), stroke: url(0), 'stroke-width': 2.5, 'stroke-linecap': 'round', class: 'wm-shadow' }],
    ['path', { d: PAD, stroke: col('c2'), 'stroke-width': 2.5, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', { d: PAD, stroke: url(1), 'stroke-width': 2.5, 'stroke-linecap': 'round', class: 'wm-k' }],
  ]
}
