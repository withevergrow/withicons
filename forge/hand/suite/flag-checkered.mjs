// forge/hand/suite/flag-checkered.mjs — a violet pole flying a blue-framed flag with a bold 4 x 3 checker of light and blue squares
import { col } from '../../styles/_suite-core.mjs'

const NAME = 'flag-checkered'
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
const down = (d, dy) => d.replace(/([MLTHVCSQAZ])([^MLTHVCSQAZ]*)/g, (m, c, a) => {
  const v = (a.match(/-?(?:\d+\.?\d*|\.\d+)/g) || []).map(Number)
  if (NN[c]) for (let i = 0; i < v.length; i++) if (NY[c].includes(i % NN[c])) v[i] = r2(v[i] + dy)
  return c + v.join(' ')
})

const flag = (dy = 0) => `M5.25 ${3.5 + dy}H18.75A1.25 1.25 0 0 1 20 ${4.75 + dy}V${12.75 + dy}A1.25 1.25 0 0 1 18.75 ${14 + dy}H5.25Z`
const X0 = 6.25, Y0 = 4.5, CW = 3.2, CH = 2.83
const cells = () => {
  let d = ''
  for (let j = 0; j < 3; j++) for (let i = 0; i < 4; i++) if ((i + j) % 2) {
    const x = r2(X0 + i * CW), y = r2(Y0 + j * CH)
    d += `M${x} ${y}H${r2(x + CW)}V${r2(y + CH)}H${x}Z`
  }
  return d
}

export default function render() {
  return [
    ['defs', {}, [lipG(0, 'c1'), sheenG(1, 5, 3.5, 20, 14)]],
    ['path', { d: flag(0.6), fill: url(0), class: 'wm-shadow' }],
    ['path', { d: flag(), fill: col('c1'), class: 'wm-k' }],
    ['path', { d: cells(), fill: col('edge'), class: 'wm-k' }],
    ['path', { d: flag(), fill: url(1), class: 'wm-k' }],
    // pole with a round finial
    ['path', { d: 'M4 4H6V21A1 1 0 0 1 4 21Z', fill: col('c2'), class: 'wm-a' }],
    ['circle', { cx: 5, cy: 3, r: 1.5, fill: col('c2'), class: 'wm-a' }],
    ['circle', { cx: 4.6, cy: 2.6, r: 0.55, fill: col('shine'), 'fill-opacity': 0.6, class: 'wm-shine' }],
  ]
}
