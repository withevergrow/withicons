// forge/hand/halloween/git-graph.mjs — a commit history like git-branch: a straight pumpkin-orange trunk with three commit
// nodes and a branch curving out to a witch-purple commit in its own lane, thick ink-rimmed lines and lit shoulders.
// Replaces three nodes on a wiggly line. Motion: trunk wm-k (draw), branch line + node wm-a (nudge).
const NAME = 'git-graph'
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
  const R = 2.7, W = 2.4
  const trunk = [[6, 4.6], [6, 12], [6, 19.4]], tip = [18, 7.6]
  const TR = 'M6 4.6L6 19.4', BR = 'M6 16.4C12.5 16.4 18 13.6 18 7.6'
  const arc = (x, y, r) => `M${f(x - r * 0.97)} ${f(y - r * 0.26)}A${r} ${r} 0 0 1 ${f(x - r * 0.26)} ${f(y - r * 0.97)}`
  return [
    ['defs', {}, [ORANGE(0, 10, 13, 12.5), PURPLE(1, 18.5, 8.2, 4), HALO(2)]],
    BG(2),
    ['path', { d: [...trunk, tip].map(([x, y]) => disc(x + 0.15, y + 0.85, R)).join(''), ...SH }],
    ['path', { d: shift(TR) + shift(BR), ...SHL(W) }],
    ...bar(TR, url(0), W),
    ['path', { d: trunk.map(([x, y]) => disc(x, y, R + 0.36)).join(''), fill: C.ink, class: 'wm-k' }],
    ['path', { d: trunk.map(([x, y]) => disc(x, y, R - 0.36)).join(''), fill: url(0), class: 'wm-k' }],
    ...bar(BR, url(0), W, 'wm-a'),
    ['path', { d: disc(tip[0], tip[1], R + 0.36), fill: C.ink, class: 'wm-a' }],
    ['path', { d: disc(tip[0], tip[1], R - 0.36), fill: url(1), class: 'wm-a' }],
    ['path', { d: [...trunk, tip].map(([x, y]) => arc(x, y, R - 0.95)).join(''), ...SHINE(0.5, 0.6) }],
  ]
}
