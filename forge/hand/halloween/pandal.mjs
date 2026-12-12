// forge/hand/halloween/pandal.mjs — a festival pandal: a pitched pumpkin-orange roof with curled eaves and a candle-lit finial,
// a gold scalloped valance under the eave, two witch-purple pillars on a plinth, and a warm candle-lit interior with a hanging
// purple lamp between them. Replaces the tent / bed canopy with dark merging drapes.
// Motion: roof, pillars, interior wm-k (breathe), valance + lamp wm-a (sway about 12,9).
const NAME = 'pandal'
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

const ROOF = 'M12 3.2L21.2 8.6C21.9 9 21.8 9.8 21 9.8L3 9.8C2.2 9.8 2.1 9 2.8 8.6Z'
const VAL = 'M4 9.8L20 9.8L20 11A1.33 1.33 0 0 1 17.33 11A1.33 1.33 0 0 1 14.67 11A1.33 1.33 0 0 1 12 11A1.33 1.33 0 0 1 9.33 11A1.33 1.33 0 0 1 6.67 11A1.33 1.33 0 0 1 4 11Z'
const ROOM = 'M6.6 11L17.4 11L17.4 19.6L6.6 19.6Z'
const POSTS = 'M4.4 11.2L6.6 11.2L6.6 19.6L4.4 19.6ZM17.4 11.2L19.6 11.2L19.6 19.6L17.4 19.6Z'
const PLINTH = 'M3.2 19.6L20.8 19.6A0.9 0.9 0 0 1 20.8 21.4L3.2 21.4A0.9 0.9 0 0 1 3.2 19.6Z'
const LAMP = 'M12 13.6C13.2 13.6 13.8 14.6 13.8 15.4C13.8 16.4 12.9 17 12 17C11.1 17 10.2 16.4 10.2 15.4C10.2 14.6 10.8 13.6 12 13.6Z'

export default function render() {
  return [
    ['defs', {}, [ORANGE(0, 12, 8, 10), PURPLE(1, 12, 15, 9), GLOW(2, 12, 14.8, 7.5),
      ['linearGradient', { id: id(3), x1: 0, y1: 9.8, x2: 0, y2: 12.4, gradientUnits: 'userSpaceOnUse' }, [st(0, C.tint), st(0.4, C.accent), st(1, C.accent)]],
      HALO(4)]],
    BG(4),
    ['path', { d: shift(ROOF) + shift(POSTS) + shift(PLINTH), ...SH }],
    ['path', { d: ROOM, fill: url(2), class: 'wm-k' }],
    ['path', { d: 'M12 11.4L12 13.6', ...ROUND, stroke: C.ink, 'stroke-width': 0.5, class: 'wm-a' }],
    ['path', { d: LAMP, fill: url(1), ...INK, 'stroke-width': 0.6, class: 'wm-a' }],
    ['path', { d: disc(11.5, 15, 0.35), fill: C.shine, 'fill-opacity': 0.7, class: 'wm-a' }],
    ['path', { d: POSTS, fill: url(1), ...INK, class: 'wm-k' }],
    ['path', { d: PLINTH, fill: url(1), ...INK, class: 'wm-k' }],
    ['path', { d: VAL, fill: url(3), ...INK, class: 'wm-a' }],
    ['path', { d: ROOF, fill: url(0), ...INK, class: 'wm-k' }],
    ['path', { d: disc(12, 2.6, 1), fill: C.tint, ...INK, 'stroke-width': 0.6, class: 'wm-k' }],
    ['path', { d: 'M5.4 8.2L11.4 4.6', ...SHINE(0.55, 0.6) }],
    ['path', { d: 'M5 12.4L5 18.6', ...SHINE(0.4, 0.5) }],
  ]
}
