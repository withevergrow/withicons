// forge/hand/suite/lion-head.mjs — a lion face: a warm scalloped mane ring round a blue face with round ears, light muzzle and a dark nose
import { col } from '../../styles/_suite-core.mjs'

const NAME = 'lion-head'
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

const CX = 12, CY = 12.25
const mane = (dy = 0) => {
  const n = 12, R = 8.1, rr = 2.35
  let d = ''
  for (let k = 0; k <= n; k++) {
    const a = (k / n) * 2 * Math.PI - Math.PI / 2
    const x = r2(CX + R * Math.cos(a)), y = r2(CY + dy + R * Math.sin(a))
    d += k ? `A${rr} ${rr} 0 0 1 ${x} ${y}` : `M${x} ${y}`
  }
  return d + 'Z'
}

export default function render() {
  return [
    ['defs', {}, [lipG(0, 'accent'), sheenG(1, 2, 2, 22, 22), lipG(2, 'c1'), sheenG(3, 6, 6, 18, 19)]],
    ['path', { d: mane(0.6), fill: url(0), class: 'wm-shadow' }],
    ['path', { d: mane(), fill: col('accent'), class: 'wm-k' }],
    ['path', { d: mane(), fill: url(1), class: 'wm-k' }],
    // ears
    ['circle', { cx: 7.6, cy: 7.6, r: 2.1, fill: col('c1'), class: 'wm-k' }],
    ['circle', { cx: 16.4, cy: 7.6, r: 2.1, fill: col('c1'), class: 'wm-k' }],
    ['circle', { cx: 7.6, cy: 7.6, r: 0.95, fill: col('tint'), class: 'wm-k' }],
    ['circle', { cx: 16.4, cy: 7.6, r: 0.95, fill: col('tint'), class: 'wm-k' }],
    // face
    ['circle', { cx: CX, cy: 13.35, r: 6, fill: url(2), class: 'wm-shadow' }],
    ['circle', { cx: CX, cy: 12.75, r: 6, fill: col('c1'), class: 'wm-k' }],
    ['circle', { cx: CX, cy: 12.75, r: 6, fill: url(3), class: 'wm-k' }],
    // eyes
    ['circle', { cx: 9.6, cy: 11.25, r: 1.05, fill: col('edge'), class: 'wm-a' }],
    ['circle', { cx: 14.4, cy: 11.25, r: 1.05, fill: col('edge'), class: 'wm-a' }],
    ['circle', { cx: 9.75, cy: 11.4, r: 0.5, fill: col('shadow'), class: 'wm-a' }],
    ['circle', { cx: 14.55, cy: 11.4, r: 0.5, fill: col('shadow'), class: 'wm-a' }],
    // muzzle, nose, mouth
    ['circle', { cx: 10.65, cy: 15.25, r: 1.75, fill: col('tint'), class: 'wm-k' }],
    ['circle', { cx: 13.35, cy: 15.25, r: 1.75, fill: col('tint'), class: 'wm-k' }],
    ['path', { d: 'M10.6 13.4H13.4L12 15.1Z', fill: col('shadow'), stroke: col('shadow'), 'stroke-width': 0.7, 'stroke-linejoin': 'round', class: 'wm-k' }],
    ['path', { d: 'M12 15.1V16.25', stroke: col('shadow'), 'stroke-width': 0.6, 'stroke-linecap': 'round', class: 'wm-k' }],
  ]
}
