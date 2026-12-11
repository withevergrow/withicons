// forge/hand/halloween/circle-dashed.mjs — a dashed ring of eight thick pumpkin-orange segments with a solid midnight rim and
// lit outer edges, chunky enough to survive at 16px. Replaces the faint pale dashes with thin outlines and the big inner glow.
// Motion: ring wm-k (spins about 12,12).
const NAME = 'circle-dashed'
import { C } from '../../styles/_halloween-palettes.mjs'

const id = n => `wg-halloween-${NAME}-${n}`, url = n => `url(#${id(n)})`
const f = v => Math.round(v * 100) / 100
const st = (o, c, op) => ['stop', op === undefined ? { offset: o, 'stop-color': c } : { offset: o, 'stop-color': c, 'stop-opacity': op }]
const INK = { stroke: C.ink, 'stroke-width': 0.72, 'stroke-linejoin': 'round' }
const ROUND = { fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }
const rg = (n, cx, cy, r, stops, fo = 3.2) => ['radialGradient', { id: id(n), cx, cy, r, fx: f(cx - fo), fy: f(cy - fo), gradientUnits: 'userSpaceOnUse' }, stops]
const ORANGE = (n, cx, cy, r) => rg(n, cx, cy, r, [st(0, C.c1), st(0.45, C.c1), st(1, C.c2)])
const PURPLE = (n, cx, cy, r) => rg(n, cx, cy, r, [st(0, C.c3), st(0.45, C.c3), st(1, C.edge)])
const GLOW = (n, cx, cy, r) => rg(n, cx, cy, r, [st(0, C.tint), st(0.55, C.tint), st(1, C.accent)], 0)
const HALO = n => rg(n, 12, 12.6, 12, [st(0, C.accent, 0.36), st(0.55, C.accent, 0.162), st(1, C.accent, 0)], 0)
const BG = n => ['path', { d: 'M0 0H24V24H0Z', fill: url(n), class: 'wm-deco' }]
// map every point of an absolute path (M L C Q A Z only; arcs circular) through fn
function mapD(d, fn) {
  return d.replace(/([MLCQAZ])([^MLCQAZ]*)/g, (_, c, args) => {
    const v = args.trim() ? args.trim().split(/[\s,]+/).map(Number) : [], o = []
    if (c === 'A') for (let i = 0; i < v.length; i += 7) o.push(v[i], v[i + 1], v[i + 2], v[i + 3], v[i + 4], ...fn(v[i + 5], v[i + 6]))
    else for (let i = 0; i < v.length; i += 2) o.push(...fn(v[i], v[i + 1]))
    return c + o.map(f).join(' ')
  })
}
const shift = (d, dx = 0.15, dy = 0.85) => mapD(d, (x, y) => [x + dx, y + dy])
const disc = (x, y, r) => `M${f(x - r)} ${f(y)}A${f(r)} ${f(r)} 0 1 0 ${f(x + r)} ${f(y)}A${f(r)} ${f(r)} 0 1 0 ${f(x - r)} ${f(y)}Z`
const SH = { fill: C.shadow, 'fill-opacity': 0.3, class: 'wm-shadow' }
const SHL = w => ({ ...ROUND, stroke: C.shadow, 'stroke-opacity': 0.3, 'stroke-width': w, class: 'wm-shadow' })
const SHINE = (w = 0.5, op = 0.6) => ({ ...ROUND, stroke: C.shine, 'stroke-opacity': op, 'stroke-width': w, class: 'wm-shine' })
// a thick ink-rimmed stroke: ink underneath, colour on top
const bar = (d, paint, w, cls = 'wm-k') => [
  ['path', { d, ...ROUND, stroke: C.ink, 'stroke-width': f(w + 0.72), class: cls }],
  ['path', { d, ...ROUND, stroke: paint, 'stroke-width': f(w - 0.72), class: cls }],
]

export default function render() {
  const R = 8.6, W = 2.8, n = 8, half = 6
  const seg = (k, r = R, h = half) => {
    const a0 = (k * 360 / n - 90 + 22.5 - h) * Math.PI / 180, a1 = (k * 360 / n - 90 + 22.5 + h) * Math.PI / 180
    return `M${f(12 + r * Math.cos(a0))} ${f(12 + r * Math.sin(a0))}A${r} ${r} 0 0 1 ${f(12 + r * Math.cos(a1))} ${f(12 + r * Math.sin(a1))}`
  }
  const ring = Array.from({ length: n }, (_, k) => seg(k)).join('')
  const lit = [4, 5, 6, 7].map(k => seg(k, R + 0.6, half * 0.6)).join('')
  return [
    ['defs', {}, [ORANGE(0, 12, 13, 12), HALO(1)]],
    BG(1),
    ['path', { d: shift(ring), ...SHL(W + 0.3) }],
    ['path', { d: ring, ...ROUND, stroke: C.ink, 'stroke-width': f(W + 0.8), class: 'wm-k' }],
    ['path', { d: ring, ...ROUND, stroke: url(0), 'stroke-width': f(W - 0.8), class: 'wm-k' }],
    ['path', { d: lit, ...SHINE(0.5, 0.6) }],
  ]
}
