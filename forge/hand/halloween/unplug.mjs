// forge/hand/halloween/unplug.mjs — unplugged: on one diagonal, a pumpkin-orange plug with two bone prongs and its cable
// (lower left) pulled a small gap away from a witch-purple socket with two dark slots and its cable (upper right), with two
// slime-green sparks in the gap. Replaces the tilted, scattered pieces that read as a bandage.
// Motion: plug + socket wm-k (pulse), sparks wm-s (flicker).
const NAME = 'unplug'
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

// drawn on a horizontal axis (y = 12), then turned 45 degrees up about 12,12
const A = -45 * Math.PI / 180, ca = Math.cos(A), sa = Math.sin(A)
const rot = d => mapD(d, (x, y) => [12 + (x - 12) * ca - (y - 12) * sa, 12 + (x - 12) * sa + (y - 12) * ca])
const PLUG = 'M3.6 9.6C3.6 8.6 4.3 8 5.2 8L8.4 8A1.6 1.6 0 0 1 10 9.6L10 14.4A1.6 1.6 0 0 1 8.4 16L5.2 16C4.3 16 3.6 15.4 3.6 14.4Z'
const PRONGS = 'M10 9.7L12.1 9.7A0.6 0.6 0 0 1 12.1 10.9L10 10.9ZM10 13.1L12.1 13.1A0.6 0.6 0 0 1 12.1 14.3L10 14.3Z'
const SOCK = 'M15.6 7.4L18.8 7.4C19.7 7.4 20.4 8.1 20.4 9L20.4 15C20.4 15.9 19.7 16.6 18.8 16.6L15.6 16.6A1.6 1.6 0 0 1 14 15L14 9A1.6 1.6 0 0 1 15.6 7.4Z'
const SLOTS = 'M14 9.8L15.6 9.8L15.6 10.8L14 10.8ZM14 13.2L15.6 13.2L15.6 14.2L14 14.2Z'
const CABLE_L = 'M3.6 12L0.8 12', CABLE_R = 'M20.4 12L23.2 12'

export default function render() {
  const [plug, prongs, sock, slots, cl, cr] = [PLUG, PRONGS, SOCK, SLOTS, CABLE_L, CABLE_R].map(rot)
  const sparks = rot('M13 6.2L13 4.4M13 17.8L13 19.6')
  return [
    ['defs', {}, [ORANGE(0, 7, 15, 7), PURPLE(1, 16.5, 7.5, 8), HALO(2)]],
    BG(2),
    ['path', { d: shift(plug) + shift(sock), ...SH }],
    ['path', { d: shift(cl) + shift(cr), ...SHL(2.2) }],
    ...bar(cl, url(0), 2.4),
    ...bar(cr, url(1), 2.4),
    ['path', { d: prongs, fill: C.tint, ...INK, 'stroke-width': 0.6, class: 'wm-k' }],
    ['path', { d: plug, fill: url(0), ...INK, class: 'wm-k' }],
    ['path', { d: sock, fill: url(1), ...INK, class: 'wm-k' }],
    ['path', { d: slots, fill: C.ink, class: 'wm-k' }],
    ['path', { d: rot('M5.2 9.1L8.4 9.1') + rot('M15.6 8.5L18.8 8.5'), ...SHINE(0.5, 0.6) }],
    ...bar(sparks, C.c4, 1.5, 'wm-s'),
  ]
}
