// forge/hand/halloween/battery-charging.mjs — the battery family's pumpkin-orange cell (one continuous rounded body, candle-lit
// window, purple terminal) with a big slime-green lightning bolt laid over it. Replaces the cell split into two halves round a
// thin bolt. Motion: cell wm-k (pulse), bolt wm-s (flickers with current).
const NAME = 'battery-charging'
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

const OUT = 'M4.2 6L16.6 6A2.6 2.6 0 0 1 19.2 8.6L19.2 15.4A2.6 2.6 0 0 1 16.6 18L4.2 18A2.6 2.6 0 0 1 1.6 15.4L1.6 8.6A2.6 2.6 0 0 1 4.2 6Z'
const WIN = 'M4.3 7.9L16.5 7.9A0.8 0.8 0 0 1 17.3 8.7L17.3 15.3A0.8 0.8 0 0 1 16.5 16.1L4.3 16.1A0.8 0.8 0 0 1 3.5 15.3L3.5 8.7A0.8 0.8 0 0 1 4.3 7.9Z'
const TERM = 'M20.1 9.7L21.4 9.7A1 1 0 0 1 22.4 10.7L22.4 13.3A1 1 0 0 1 21.4 14.3L20.1 14.3Z'
const BOLT = 'M12.4 3.4L6.6 12.9L10.2 12.9L8.9 20.6L14.9 10.9L11.3 10.9Z'

export default function render() {
  return [
    ['defs', {}, [ORANGE(0, 10.4, 12.6, 11), GLOW(1, 10.4, 12.3, 8), HALO(2),
      rg(3, 10.8, 12, 9, [st(0, C.c4), st(0.6, C.c4), st(1, C.c4, 0.85)], 2)]],
    BG(2),
    ['path', { d: shift(OUT) + shift(TERM) + shift(BOLT), ...SH }],
    ['path', { d: TERM, fill: C.c3, ...INK, class: 'wm-k' }],
    ['path', { d: OUT + WIN, fill: url(0), 'fill-rule': 'evenodd', ...INK, class: 'wm-k' }],
    ['path', { d: WIN, fill: url(1), class: 'wm-shine' }],
    ['path', { d: 'M2.6 14.8L2.6 8.8A1.9 1.9 0 0 1 4.4 6.9L9 6.9', ...SHINE(0.5, 0.55) }],
    ['path', { d: BOLT, fill: C.ink, stroke: C.ink, 'stroke-width': 1.5, 'stroke-linejoin': 'round', class: 'wm-s' }],
    ['path', { d: BOLT, fill: url(3), class: 'wm-s' }],
    ['path', { d: 'M11.6 5.4L8 11.6', ...SHINE(0.45, 0.6), class: 'wm-s' }],
  ]
}
