// forge/hand/halloween/lion-head.mjs — a front-facing lion: a scalloped witch-purple mane ring round a round pumpkin-orange face
// with two small rounded ears, candle-lit muzzle, two glinting eyes, an ink nose and a little smile. Replaces the purple mane
// blob whose goggle eyes and cramped face fell apart at 24px. Motion: head wm-k (rocks about 12,21), eyes wm-a (blink at 12,11).
const NAME = 'lion-head'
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

// a ring of n outward bumps of radius b whose ends sit on a circle of radius R round (cx, cy)
function scallop(cx, cy, R, n, b, a0 = -90) {
  const p = k => { const a = (a0 + k * 360 / n) * Math.PI / 180; return [cx + R * Math.cos(a), cy + R * Math.sin(a)] }
  let d = `M${f(p(0)[0])} ${f(p(0)[1])}`
  for (let k = 1; k <= n; k++) d += `A${b} ${b} 0 0 1 ${f(p(k)[0])} ${f(p(k)[1])}`
  return d + 'Z'
}

export default function render() {
  const mane = scallop(12, 12.2, 8.6, 12, 2.5, -75)
  const face = disc(12, 12.8, 6.3)
  const ears = disc(7.6, 7.4, 1.7) + disc(16.4, 7.4, 1.7)
  const muzzle = 'M12 13.6C10.6 13.6 8.9 14.3 8.9 15.9C8.9 17.4 10.3 18.2 12 18.2C13.7 18.2 15.1 17.4 15.1 15.9C15.1 14.3 13.4 13.6 12 13.6Z'
  const nose = 'M10.7 13.7L13.3 13.7C13.6 13.7 13.7 14 13.5 14.3L12.4 15.5C12.2 15.7 11.8 15.7 11.6 15.5L10.5 14.3C10.3 14 10.4 13.7 10.7 13.7Z'
  return [
    ['defs', {}, [PURPLE(0, 12, 12.2, 11.5), ORANGE(1, 12, 12.8, 8), GLOW(2, 12, 15.9, 3.6), HALO(3)]],
    BG(3),
    ['path', { d: shift(mane), ...SH }],
    ['path', { d: mane, fill: url(0), ...INK, class: 'wm-k' }],
    ['path', { d: ears, fill: url(1), ...INK, class: 'wm-k' }],
    ['path', { d: disc(7.6, 7.4, 0.7) + disc(16.4, 7.4, 0.7), fill: C.c2, class: 'wm-k' }],
    ['path', { d: face, fill: url(1), ...INK, class: 'wm-k' }],
    ['path', { d: muzzle, fill: url(2), ...INK, class: 'wm-k' }],
    ['path', { d: 'M12 15.5L12 16.5M10.4 16.7C11.1 17.4 11.6 17.1 12 16.5C12.4 17.1 12.9 17.4 13.6 16.7', ...ROUND, stroke: C.ink, 'stroke-width': 0.6, class: 'wm-k' }],
    ['path', { d: nose, fill: C.ink, class: 'wm-k' }],
    ['path', { d: 'M8.7 10.6C9.4 9.9 10.3 9.9 10.9 10.4M15.3 10.6C14.6 9.9 13.7 9.9 13.1 10.4', ...ROUND, stroke: C.c2, 'stroke-width': 0.5, class: 'wm-k' }],
    ['path', { d: disc(9.7, 11.9, 1) + disc(14.3, 11.9, 1), fill: C.ink, class: 'wm-a' }],
    ['path', { d: disc(10, 11.55, 0.32) + disc(14.6, 11.55, 0.32), fill: C.shine, class: 'wm-a' }],
    ['path', { d: 'M7.3 10.6A5 5 0 0 1 10.2 7.5', ...SHINE(0.6, 0.6) }],
    ['path', { d: 'M5 6.4A8.6 8.6 0 0 1 9 4.1', ...SHINE(0.5, 0.45) }],
  ]
}
