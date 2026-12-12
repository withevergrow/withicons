// forge/hand/halloween/pichkari.mjs — a Holi hand-pump pichkari aimed up and right: a pumpkin-orange barrel with purple bands,
// a tapered purple nozzle, a bone plunger rod with a T handle, and a spray of coloured drops leaving the nozzle. Replaces the
// white tube with green sprigs that read as a bottle or syringe. Motion: pump wm-k (nudges along 328), drops wm-s (flicker).
const NAME = 'pichkari'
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

// drawn on a horizontal axis (y = 12), then turned 35 degrees up about 12,12
const A = -35 * Math.PI / 180, ca = Math.cos(A), sa = Math.sin(A)
const rot = d => mapD(d, (x, y) => [12 + (x - 12) * ca - (y - 12) * sa, 12 + (x - 12) * sa + (y - 12) * ca])
const BARREL = 'M7.4 8.4L15.4 8.4A1.4 1.4 0 0 1 16.8 9.8L16.8 14.2A1.4 1.4 0 0 1 15.4 15.6L7.4 15.6A1.4 1.4 0 0 1 6 14.2L6 9.8A1.4 1.4 0 0 1 7.4 8.4Z'
const BANDS = 'M8 8.4L9.4 8.4L9.4 15.6L8 15.6ZM13.4 8.4L14.8 8.4L14.8 15.6L13.4 15.6Z'
const NOZ = 'M16.8 9.9L20.6 11.2L20.6 12.8L16.8 14.1Z'
const ROD = 'M3.4 11.2L6 11.2L6 12.8L3.4 12.8Z'
const HANDLE = 'M2.4 8.4A0.8 0.8 0 0 1 4 8.4L4 15.6A0.8 0.8 0 0 1 2.4 15.6Z'

export default function render() {
  const [barrel, bands, noz, rod, handle] = [BARREL, BANDS, NOZ, ROD, HANDLE].map(rot)
  const drops = [[20.9, 3.5, 1.35, C.c4], [22.4, 7.3, 1, C.c3], [17.9, 2.2, 0.85, C.c1]]
  return [
    ['defs', {}, [ORANGE(0, 11, 12, 9), PURPLE(1, 14, 10, 10), HALO(2)]],
    BG(2),
    ['path', { d: shift(barrel) + shift(noz) + shift(rod) + shift(handle), ...SH }],
    ['path', { d: rod, fill: C.tint, ...INK, class: 'wm-k' }],
    ['path', { d: handle, fill: url(1), ...INK, class: 'wm-k' }],
    ['path', { d: noz, fill: url(1), ...INK, class: 'wm-k' }],
    ['path', { d: barrel, fill: url(0), ...INK, class: 'wm-k' }],
    ['path', { d: bands, fill: C.c3, class: 'wm-k' }],
    ['path', { d: barrel, fill: 'none', ...INK, class: 'wm-k' }],
    ['path', { d: rot('M7.4 9.6L15.4 9.6'), ...SHINE(0.55, 0.6) }],
    ...drops.map(([x, y, r, c]) => ['path', { d: disc(x, y, r), fill: c, ...INK, 'stroke-width': 0.6, class: 'wm-s' }]),
  ]
}
