// forge/hand/suite/pandal.mjs — a festival pandal: a pointed blue tent canopy with a finial, a orange scalloped valance hanging from its eave, two violet pillars on a base step and a light arched doorway between them; the generated drawing was a muddle of triangles and an arch.
import { col } from '../../styles/_suite-core.mjs'

const id = n => `wg-suite-${NAME}-${n}`
const url = n => `url(#${id(n)})`
const stop = (offset, role, op) => ['stop', op == null ? { offset, 'stop-color': col(role) } : { offset, 'stop-color': col(role), 'stop-opacity': op }]
const lin = (n, x1, y1, x2, y2, stops) => ['linearGradient', { id: id(n), x1, y1, x2, y2, gradientUnits: 'userSpaceOnUse' }, stops]
const lipG = (n, role) => lin(n, 0, -40, 0, 80, [stop(0, role), stop(1, 'shadow')])
const sheenG = (n, x1, y1, x2, y2) => lin(n, x1, y1, x2, y2, [stop(0, 'shine', 0.3), stop(0.5, 'shine', 0), stop(0.5, 'shadow', 0), stop(1, 'shadow', 0.24)])
const r2 = v => Math.round(v * 100) / 100
// shift an absolute path down by dy (for the depth lip)
const NY = { M: [1], L: [1], T: [1], H: [], V: [0], C: [1, 3, 5], S: [1, 3], Q: [1, 3], A: [6], Z: [] }
const NN = { M: 2, L: 2, T: 2, H: 1, V: 1, C: 6, S: 4, Q: 4, A: 7, Z: 0 }
const down = (d, dy = 0.6) => d.replace(/([MLTHVCSQAZ])([^MLTHVCSQAZ]*)/g, (m, c, a) => {
  const v = (a.match(/-?(?:\d+\.?\d*|\.\d+)/g) || []).map(Number)
  if (NN[c]) for (let i = 0; i < v.length; i++) if (NY[c].includes(i % NN[c])) v[i] = r2(v[i] + dy)
  return c + v.join(' ')
})

const NAME = 'pandal'

const ROOF = 'M12 2.6C13.2 4.9 16.4 7.4 21.2 8.6A.8 .8 0 0 1 21 10.2H3A.8 .8 0 0 1 2.8 8.6C7.6 7.4 10.8 4.9 12 2.6Z'
// valance: a band under the eave with five scallops
const scal = () => {
  let d = 'M3.6 9.8H20.4V11.4'
  const n = 5, w = 16.8 / n
  for (let i = 0; i < n; i++) { const x = 20.4 - w * (i + 1); d += `A${r2(w / 2)} ${r2(w / 2)} 0 0 1 ${r2(x)} 11.4` }
  return d + 'Z'
}
const VAL = scal()
const WALL = 'M6.4 12H17.6V20.4H6.4Z'
const DOOR = 'M9.6 20.4V16.6A2.4 2.4 0 0 1 14.4 16.6V20.4Z'
const PIL = x => `M${x - 1.1} 11.6H${x + 1.1}V20.4H${x - 1.1}Z`
const BASE = 'M3.4 20H20.6A.9 .9 0 0 1 21.5 20.9V21.1A.9 .9 0 0 1 20.6 22H3.4A.9 .9 0 0 1 2.5 21.1V20.9A.9 .9 0 0 1 3.4 20Z'

export default function render() {
  return [
    ['defs', {}, [lipG(0, 'c1'), lipG(1, 'c2'), lipG(4, 'accent'), sheenG(2, 2.5, 2.5, 21.5, 22), sheenG(3, 2.5, 9.8, 21.5, 14)]],
    // back wall with the doorway
    ['path', { d: WALL, fill: col('c4'), class: 'wm-k' }],
    ['path', { d: DOOR, fill: col('tint'), class: 'wm-k' }],
    ['path', { d: down(`${PIL(5.2)}${PIL(18.8)}${BASE}`), fill: url(1), class: 'wm-shadow' }],
    ['path', { d: `${PIL(5.2)}${PIL(18.8)}${BASE}`, fill: col('c2'), class: 'wm-k' }],
    ['path', { d: `${PIL(5.2)}${PIL(18.8)}${BASE}`, fill: url(2), class: 'wm-k' }],
    // canopy
    ['path', { d: down(ROOF), fill: url(0), class: 'wm-shadow' }],
    ['path', { d: ROOF, fill: col('c1'), class: 'wm-k' }],
    ['path', { d: ROOF, fill: url(2), class: 'wm-k' }],
    ['path', { d: 'M12 4.6V8.4', stroke: col('edge'), 'stroke-width': 1.1, 'stroke-linecap': 'round', 'stroke-opacity': 0.8, class: 'wm-deco' }],
    ['circle', { cx: 12, cy: 2.3, r: 1.1, fill: col('c2'), class: 'wm-deco' }],
    // valance (sways)
    ['path', { d: down(VAL), fill: url(4), class: 'wm-shadow' }],
    ['path', { d: VAL, fill: col('accent'), class: 'wm-a' }],
    ['path', { d: VAL, fill: url(3), class: 'wm-a' }],
  ]
}
