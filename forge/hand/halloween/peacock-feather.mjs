// forge/hand/halloween/peacock-feather.mjs — a peacock feather: a big witch-purple teardrop plume with a large concentric eye
// (slime-green rim, pumpkin ring, midnight core with a glint), a centre vein and a few barb notches, on a curved bone quill.
// Replaces the small fuzzy eye on a thin line that read as a lollipop. Motion: feather wm-k (sways about 6,20), eye wm-a (twinkles).
const NAME = 'peacock-feather'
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
  // plume: a circle round (15.2, 8.8) narrowing to a point at (7, 17)
  const cx = 15.2, cy = 8.8, r = 6.4, tx = 6.6, ty = 17.4
  const dx = tx - cx, dy = ty - cy, d = Math.hypot(dx, dy), base = Math.atan2(dy, dx), a = Math.acos(r / d)
  const t1 = [cx + r * Math.cos(base + a), cy + r * Math.sin(base + a)], t2 = [cx + r * Math.cos(base - a), cy + r * Math.sin(base - a)]
  const k = 0.45 // bow the flanks out a little
  const c1 = [t1[0] + (tx - t1[0]) * 0.5 + (t1[0] - cx) * k * 0.3, t1[1] + (ty - t1[1]) * 0.5 + (t1[1] - cy) * k * 0.3]
  const c2 = [t2[0] + (tx - t2[0]) * 0.5 + (t2[0] - cx) * k * 0.3, t2[1] + (ty - t2[1]) * 0.5 + (t2[1] - cy) * k * 0.3]
  const P = ([x, y]) => `${f(x)} ${f(y)}`
  const PLUME = `M${tx} ${ty}Q${P(c2)} ${P(t2)}A${r} ${r} 0 1 0 ${P(t1)}Q${P(c1)} ${tx} ${ty}Z`
  const QUILL = 'M3 21.4C3.8 19.8 5.2 18.4 7.4 16.8'
  const VEIN = 'M7.2 16.8C8.8 15.4 10.2 13.9 11.6 12.4'
  const BARBS = 'M9.4 13.2L8.6 12.2M10.6 15.4L11.6 16.2M11.8 10.6L10.9 9.4M13.2 13.6L14.4 14.2'
  const eye = [15.6, 8.4]
  return [
    ['defs', {}, [PURPLE(0, 14, 10, 10), ORANGE(1, eye[0], eye[1], 4.5), HALO(2)]],
    BG(2),
    ['path', { d: shift(PLUME), ...SH }],
    ['path', { d: shift(QUILL), ...SHL(1.8) }],
    ...bar(QUILL, C.tint, 1.9),
    ['path', { d: PLUME, fill: url(0), ...INK, class: 'wm-k' }],
    ['path', { d: VEIN + BARBS, ...ROUND, stroke: C.ink, 'stroke-width': 0.55, class: 'wm-k' }],
    ['path', { d: disc(eye[0], eye[1], 4.3), fill: C.c4, ...INK, class: 'wm-a' }],
    ['path', { d: disc(eye[0], eye[1], 3), fill: url(1), ...INK, 'stroke-width': 0.6, class: 'wm-a' }],
    ['path', { d: disc(eye[0], eye[1], 1.55), fill: C.ink, class: 'wm-a' }],
    ['path', { d: disc(eye[0] - 0.5, eye[1] - 0.5, 0.45), fill: C.shine, class: 'wm-a' }],
    ['path', { d: `M${f(cx - r + 0.9)} ${f(cy - 1.2)}A${r - 0.9} ${r - 0.9} 0 0 1 ${f(cx - 1.4)} ${f(cy - r + 0.9)}`, ...SHINE(0.55, 0.55) }],
  ]
}
