// forge/hand/suite/rose-bouquet.mjs — a rose bouquet: three big blue rose heads, each a cup with three petal lobes and a light petal spiral, over two teal leaves, gathered in a violet paper cone with a fold and tied with a single orange ribbon band and knot; the earlier drawing had small heads over a busy orange bow that went muddy at 24px.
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

const NAME = 'rose-bouquet'

const CONE = 'M5.6 11.6H18.4L13.9 21.4A1.2 1.2 0 0 1 12.8 22.1H11.2A1.2 1.2 0 0 1 10.1 21.4Z'
const LEAVES = 'M7 12.6C4.6 11.4 2.4 12.4 1.8 14.8C4 15.6 6 15 7.4 13.6Z M17 12.6C19.4 11.4 21.6 12.4 22.2 14.8C20 15.6 18 15 16.6 13.6Z'
const ROSES = [[12, 5.4, 4, 'c1'], [7.2, 9.4, 3.9, 'c4'], [16.8, 9.4, 3.9, 'c4']]
// a petal spiral: about one and a half turns opening out from the heart
const swirl = (cx, cy, R) => {
  const p = []
  for (let t = 0; t <= Math.PI * 2.4; t += 0.2) {
    const rr = R * (0.1 + 0.5 * t / (Math.PI * 2.4))
    p.push(`${r2(cx + rr * Math.cos(t - 0.9))} ${r2(cy + 0.15 * R + rr * Math.sin(t - 0.9))}`)
  }
  return 'M' + p.join('L')
}

// a rose head: a round cup whose top edge breaks into three petal lobes
const head = (cx, cy, R, dy = 0) => {
  const y = cy + dy, k = R * 0.42
  const P = (a, rr = R) => `${r2(cx + rr * Math.cos(a))} ${r2(y + rr * Math.sin(a))}`
  const a1 = Math.PI * 1.08, a2 = Math.PI * 1.36, a3 = Math.PI * 1.64, a4 = Math.PI * 1.92
  return `M${P(a1)}A${r2(R)} ${r2(R)} 0 1 0 ${P(a4)}A${r2(k * 1.15)} ${r2(k * 1.15)} 0 0 0 ${P(a3, R * 0.86)}A${r2(k * 1.15)} ${r2(k * 1.15)} 0 0 0 ${P(a2, R * 0.86)}A${r2(k * 1.15)} ${r2(k * 1.15)} 0 0 0 ${P(a1)}Z`
}

export default function render() {
  const roses = ROSES.flatMap(([cx, cy, rr, role]) => [
    ['path', { d: head(cx, cy, rr, 0.6), fill: url(0), class: 'wm-shadow' }],
    ['path', { d: head(cx, cy, rr), fill: col(role), class: 'wm-a' }],
    ['path', { d: head(cx, cy, rr), fill: url(2), class: 'wm-a' }],
    ['path', { d: swirl(cx, cy, rr), stroke: col('edge'), 'stroke-width': 1, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', fill: 'none', 'stroke-opacity': 0.85, class: 'wm-a' }],
  ])
  return [
    ['defs', {}, [
      lipG(0, 'c1'), lipG(1, 'c2'),
      sheenG(2, 3, 1.4, 21, 13.4),
      sheenG(3, 5.6, 11.6, 18.4, 22.1),
    ]],
    ['path', { d: LEAVES, fill: col('c3'), class: 'wm-a' }],
    ['path', { d: down(CONE), fill: url(1), class: 'wm-shadow' }],
    ['path', { d: CONE, fill: col('c2'), class: 'wm-k' }],
    ['path', { d: CONE, fill: url(3), class: 'wm-k' }],
    ['path', { d: 'M9 13.4L11.4 20.2', stroke: col('edge'), 'stroke-width': 0.9, 'stroke-linecap': 'round', 'stroke-opacity': 0.6, class: 'wm-k' }],
    ...roses,
    // the ribbon: one band round the cone with a knot and two short tails
    ['path', { d: 'M7.9 16.4H16.1L15.4 17.9H8.6Z', fill: col('accent'), stroke: col('accent'), 'stroke-width': 0.4, 'stroke-linejoin': 'round', class: 'wm-s' }],
    ['path', { d: 'M11.5 17.6L10 19.8M12.5 17.6L14 19.8', stroke: col('accent'), 'stroke-width': 1, 'stroke-linecap': 'round', class: 'wm-s' }],
    ['circle', { cx: 12, cy: 17.1, r: 1.05, fill: col('accent'), class: 'wm-s' }],
  ]
}
