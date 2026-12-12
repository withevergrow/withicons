// forge/hand/suite/rakhi.mjs — a rakhi seen flat and symmetrical: a round blue rosette with twelve scalloped petals, a light inner disc holding an orange flower jewel, on a twin violet thread that runs out to both sides and ends in orange tassels; the generated drawing was a diagonal bracelet with a gear that read as a satellite.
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

const NAME = 'rakhi'

const CX = 12, CY = 11
const rosette = (R, n, bump) => {
  let d = ''
  for (let i = 0; i <= n; i++) {
    const a = -Math.PI / 2 + (i / n) * Math.PI * 2
    const x = CX + R * Math.cos(a), y = CY + R * Math.sin(a)
    d += i === 0 ? `M${r2(x)} ${r2(y)}` : `A${bump} ${bump} 0 0 1 ${r2(x)} ${r2(y)}`
  }
  return d + 'Z'
}
const PETALS = rosette(5.6, 12, 1.5)
// two strands each side, sagging a little toward the tassels
const THREAD = 'M7 10.4C5 10.4 3.4 11 2.2 12.4M7 11.8C5.2 11.8 3.8 12.3 2.8 13.4M17 10.4C19 10.4 20.6 11 21.8 12.4M17 11.8C18.8 11.8 20.2 12.3 21.2 13.4'
const TASSELS = 'M2.5 12.9C2.9 13.6 2.7 15.2 1.6 17C1 15.6 1.1 13.8 1.8 13.1Z M21.5 12.9C21.1 13.6 21.3 15.2 22.4 17C23 15.6 22.9 13.8 22.2 13.1Z'
// a six petal flower at the heart
const FLOWER = (() => {
  let d = ''
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 - Math.PI / 2
    d += `M${r2(CX + 1.25 * Math.cos(a) + 0.95)} ${r2(CY + 1.25 * Math.sin(a))}A0.95 0.95 0 1 0 ${r2(CX + 1.25 * Math.cos(a) - 0.95)} ${r2(CY + 1.25 * Math.sin(a))}A0.95 0.95 0 1 0 ${r2(CX + 1.25 * Math.cos(a) + 0.95)} ${r2(CY + 1.25 * Math.sin(a))}Z`
  }
  return d
})()

export default function render() {
  return [
    ['defs', {}, [lipG(0, 'c1'), sheenG(1, 6.4, 5.4, 17.6, 16.6)]],
    ['path', { d: THREAD, stroke: col('c2'), 'stroke-width': 1.1, 'stroke-linecap': 'round', fill: 'none', class: 'wm-k' }],
    ['path', { d: TASSELS, fill: col('accent'), class: 'wm-k' }],
    ['path', { d: down(PETALS), fill: url(0), class: 'wm-shadow' }],
    ['path', { d: PETALS, fill: col('c1'), class: 'wm-k' }],
    ['path', { d: PETALS, fill: url(1), class: 'wm-k' }],
    ['circle', { cx: CX, cy: CY, r: 3.6, fill: col('tint'), class: 'wm-k' }],
    // the jewel
    ['path', { d: FLOWER, fill: col('accent'), class: 'wm-s' }],
    ['circle', { cx: CX, cy: CY, r: 0.85, fill: col('c2'), class: 'wm-s' }],
  ]
}
