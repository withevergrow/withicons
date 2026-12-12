// forge/hand/halloween/calendar-span.mjs — the witch-purple calendar with orange binder rings, a darker header and a grid of
// candle-lit day dots, with one wide pumpkin-orange band running across three days of the middle week, its start and end days
// lit. Replaces the muddy dark page packed with tiny bars. Motion: calendar wm-k (pulse), range band wm-a (nudges right).
const NAME = 'calendar-span'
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

const PAGE = 'M5.6 4.6L18.4 4.6A2.6 2.6 0 0 1 21 7.2L21 18.6A2.6 2.6 0 0 1 18.4 21.2L5.6 21.2A2.6 2.6 0 0 1 3 18.6L3 7.2A2.6 2.6 0 0 1 5.6 4.6Z'
const HEAD = 'M5.6 4.6L18.4 4.6A2.6 2.6 0 0 1 21 7.2L21 8.6L3 8.6L3 7.2A2.6 2.6 0 0 1 5.6 4.6Z'
const pill = (x, y0, y1, w) => `M${x - w / 2} ${y0 + w / 2}A${w / 2} ${w / 2} 0 0 1 ${x + w / 2} ${y0 + w / 2}L${x + w / 2} ${y1 - w / 2}A${w / 2} ${w / 2} 0 0 1 ${x - w / 2} ${y1 - w / 2}Z`
const BAND = 'M10.2 13L17.4 13A1.6 1.6 0 0 1 17.4 16.2L10.2 16.2A1.6 1.6 0 0 1 10.2 13Z'

export default function render() {
  const rings = pill(8, 2.4, 6.8, 1.8) + pill(16, 2.4, 6.8, 1.8)
  const cols = [6.6, 10.2, 13.8, 17.4]
  return [
    ['defs', {}, [PURPLE(0, 12, 13, 12), ORANGE(1, 12, 14, 7), GLOW(2, 12, 14.6, 8), HALO(3)]],
    BG(3),
    ['path', { d: shift(PAGE), ...SH }],
    ['path', { d: PAGE, fill: url(0), ...INK, class: 'wm-k' }],
    ['path', { d: HEAD, fill: C.edge, 'fill-opacity': 0.85, class: 'wm-k' }],
    ['path', { d: 'M3 8.6L21 8.6', ...ROUND, stroke: C.ink, 'stroke-width': 0.6, class: 'wm-k' }],
    ['path', { d: PAGE, fill: 'none', ...INK, class: 'wm-k' }],
    ['path', { d: rings, fill: url(1), ...INK, class: 'wm-k' }],
    ['path', { d: [...cols.map(x => disc(x, 11.2, 0.85)), ...cols.map(x => disc(x, 18.2, 0.85)), disc(6.6, 14.6, 0.85)].join(''), fill: url(2), class: 'wm-k' }],
    ['path', { d: shift(BAND, 0.1, 0.6), ...SH }],
    ['path', { d: BAND, fill: url(1), ...INK, class: 'wm-a' }],
    ['path', { d: disc(10.2, 14.6, 0.95) + disc(17.4, 14.6, 0.95), fill: C.tint, ...INK, 'stroke-width': 0.5, class: 'wm-a' }],
    ['path', { d: 'M4 16.8L4 8', ...SHINE(0.5, 0.45) }],
    ['path', { d: 'M11.4 13.6L16.2 13.6', ...SHINE(0.45, 0.6), class: 'wm-a' }],
  ]
}
