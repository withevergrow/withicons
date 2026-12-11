// forge/hand/halloween/bell-dot.mjs — the pumpkin-orange bell of bell-off on a purple knob, with a clean flared rim, a purple
// clapper and a slime-green unread dot overlapping its top-right shoulder (a gap cut round it). Replaces the dark slimy bell
// with a dot floating off the corner. Motion: bell wm-k (rings about 11,6.5), clapper wm-a, dot wm-s (pulses at 18.6,5.4).
const NAME = 'bell-dot'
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
import { parsePath, setD } from '../../kernel/geom.mjs'
import { normalize, differenceSets } from '../../kernel/bool.mjs'

const BELL = 'M11 3.6C7.4 3.6 5.4 6.3 5.4 9.8L5.4 14.6L3.4 17.4C3.1 17.9 3.4 18.4 4 18.4L18 18.4C18.6 18.4 18.9 17.9 18.6 17.4L16.6 14.6L16.6 9.8C16.6 6.3 14.6 3.6 11 3.6Z'
const RIM = 'M4.3 16.6L17.7 16.6L18.6 17.4C18.9 17.9 18.6 18.4 18 18.4L4 18.4C3.4 18.4 3.1 17.9 3.4 17.4Z'
const CLAP = 'M8.6 19.2L13.4 19.2A2.4 2.4 0 0 1 8.6 19.2Z'
const DOT = [18.6, 5.4, 3.3]

export default function render() {
  const pts = d => normalize(parsePath(d, 0.1)[0].pts)
  const gap = pts(disc(DOT[0], DOT[1], DOT[2] + 1.1))
  const bell = setD(differenceSets(pts(BELL), gap)), rim = setD(differenceSets(pts(RIM), gap))
  return [
    ['defs', {}, [ORANGE(0, 11, 12, 10.5), PURPLE(1, 11, 19, 3), HALO(2),
      rg(3, DOT[0], DOT[1], DOT[2] + 0.4, [st(0, C.c4), st(0.5, C.c4), st(1, C.c4, 0.82)], 1.2)]],
    BG(2),
    ['path', { d: shift(bell) + shift(CLAP) + shift(disc(...DOT)), ...SH }],
    ['path', { d: CLAP, fill: url(1), ...INK, class: 'wm-a' }],
    ['path', { d: bell, fill: url(0), ...INK, class: 'wm-k' }],
    ['path', { d: rim, fill: C.c2, 'fill-opacity': 0.55, class: 'wm-k' }],
    ['path', { d: 'M4.3 16.6L17.7 16.6', ...ROUND, stroke: C.ink, 'stroke-width': 0.6, class: 'wm-k' }],
    ['path', { d: 'M7.1 11.6C7.1 8.4 8.3 6.2 10.4 5.5', ...SHINE(0.7, 0.6) }],
    ['path', { d: disc(...DOT), fill: url(3), ...INK, class: 'wm-s' }],
    ['path', { d: 'M16.6 4.6A2.2 2.2 0 0 1 18 3.3', ...SHINE(0.55, 0.7), class: 'wm-s' }],
  ]
}
