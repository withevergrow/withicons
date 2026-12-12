// forge/hand/halloween/shankh.mjs — a conch shankh on its side: a rounded pumpkin-orange shell with a clear spiral whorl at its
// blunt left end, knobs along its crown and growth ridges, tapering to a point on the right, with a flared witch-purple lip
// and candle-lit mouth curling out along its underside. Replaces the lumpy orange blob with a purple cap.
// Motion: shell wm-k (rocks about 12,12), lip wm-a (breathes).
const NAME = 'shankh'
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

const BODY = 'M3.4 11.6C3.4 7.4 6.8 5 10.8 5.2C15 5.4 19 8.2 21.8 12.4C18.4 14.6 14.8 17.2 10.6 17.6C6.6 18 3.4 15.6 3.4 11.6Z'
const KNOBS = 'M11.4 5.4C11.6 4 12.4 3.4 13.4 3.6C13.6 4.6 13.4 5.4 13 5.8ZM15.2 6.6C15.6 5.4 16.6 5 17.4 5.4C17.4 6.4 17 7.2 16.6 7.6Z'
const SPIRAL = 'M4.9 11.6A3.6 3.6 0 0 1 12.1 11.6A2.8 2.8 0 0 1 6.5 11.6A2 2 0 0 1 10.5 11.6A1.2 1.2 0 0 1 8.1 11.6'
const RIDGES = 'M14.4 7.2C15.4 9.4 15.4 12.6 14.6 15.6M17.6 9.2C18.2 10.8 18.2 12.4 17.8 13.8'
const LIP = 'M8.4 16.4C12.6 16.8 17 14.8 21.8 12.4C22.2 15.2 20.6 18.2 17.4 19.4C14 20.6 10.4 19.4 8.4 16.4Z'
const MOUTH = 'M11.6 17.9C14.6 18.2 17.6 16.8 20.2 15'

export default function render() {
  return [
    ['defs', {}, [ORANGE(0, 10.4, 11.6, 11), PURPLE(1, 15, 16.8, 8), HALO(2)]],
    BG(2),
    ['path', { d: shift(BODY) + shift(LIP) + shift(KNOBS), ...SH }],
    ['path', { d: KNOBS, fill: url(0), ...INK, class: 'wm-k' }],
    ['path', { d: BODY, fill: url(0), ...INK, class: 'wm-k' }],
    ['path', { d: SPIRAL + RIDGES, ...ROUND, stroke: C.c2, 'stroke-width': 1.3, class: 'wm-k' }],
    ['path', { d: SPIRAL + RIDGES, ...ROUND, stroke: C.ink, 'stroke-width': 0.6, class: 'wm-k' }],
    ['path', { d: 'M4.6 9.4C5.6 7.4 7.6 6.2 9.6 6.1', ...SHINE(0.6, 0.6) }],
    ['path', { d: LIP, fill: url(1), ...INK, class: 'wm-a' }],
    ['path', { d: MOUTH, ...ROUND, stroke: C.ink, 'stroke-width': 1.9, class: 'wm-a' }],
    ['path', { d: MOUTH, ...ROUND, stroke: C.tint, 'stroke-width': 0.9, class: 'wm-a' }],
  ]
}
