// forge/hand/soft3d/moon.mjs — a warm yellow crescent, one smooth solid with clean round tips, on a floor shadow.
// Replaces the purple crescent with chipped horns. Roles (moon palettes): moon c1. Motion: moon wm-k (breathe, tilt).
const N = 'moon'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF')
const id = n => `wg-soft3d-${N}-${n}`, url = n => `url(#${id(n)})`
const stop = (o, c, a = 1) => ['stop', a === 1 ? { offset: o, 'stop-color': c } : { offset: o, 'stop-color': c, 'stop-opacity': a }]
const P = (d, a, cls = 'wm-k') => ['path', { d, ...a, class: cls }]
const q = (x, y) => `${f(x)} ${f(y)}`
const ell = (x, y, rx, ry = rx) => `M${q(x - rx, y)}A${f(rx)} ${f(ry)} 0 1 0 ${q(x + rx, y)}A${f(rx)} ${f(ry)} 0 1 0 ${q(x - rx, y)}Z`
// move an absolute M L Q A Z path; wall() stacks close copies into the smooth lower-right thickness
const mv = (d, dx, dy) => d.replace(/([MLQA])([^MLQAZ]*)/g, (m, c, s) => c + s.trim().split(/[\s,]+/).map(Number)
  .map((x, i) => c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx)).map(f).join(' '))
const wall = (d, t, n) => Array.from({ length: n }, (_, i) => mv(d, t * (i + 1) / n, t * (i + 1) / n)).join('')
const lin = (n, x1, y1, x2, y2, s) => ['linearGradient', { id: id(n), x1, y1, x2, y2 }, s]
const rad = (n, cx, cy, r, s, u) => ['radialGradient', { id: id(n), ...(u ? { gradientUnits: 'userSpaceOnUse' } : {}), cx, cy, r }, s]
// a complete solid: thickness to the lower right, a darker edge in its own colour, the face, then its light(s)
const solid = (d, col, o = {}) => {
  const { t = 0.7, n = 5, lights = [], cls = 'wm-k', sh = SH, ws = 0.32, rim = 0.4 } = o, W = t ? wall(d, t, n) : ''
  return [...(t ? [P(W, { fill: col, stroke: col, 'stroke-width': rim, 'stroke-linejoin': 'round' }, cls), P(W, { fill: sh, stroke: sh, 'stroke-width': rim, 'stroke-linejoin': 'round', opacity: ws }, cls)] : []),
    ...(rim ? [P(d, { fill: col, stroke: col, 'stroke-width': rim, 'stroke-linejoin': 'round' }, cls), P(d, { fill: 'none', stroke: sh, 'stroke-opacity': 0.3, 'stroke-width': rim, 'stroke-linejoin': 'round' }, cls)] : []),
    P(d, { fill: col }, cls), ...lights.map(g => P(d, { fill: url(g) }, cls))]
}
const shine = (d, w = 0.6, op = 0.7) => P(d, { fill: 'none', stroke: SN, 'stroke-width': w, 'stroke-opacity': op, 'stroke-linecap': 'round' }, 'wm-shine')
const ground = (x, y, rx, ry = 0.6) => [1, 0.8, 0.58].map((a, i) => P(ell(x, y, rx * a, ry * a), { fill: SH, 'fill-opacity': [0.06, 0.08, 0.11][i] }, 'wm-shadow'))
// studio light on a puffy form
const PUFF = rad(0, 0.34, 0.28, 0.78, [stop(0, SN, 0.55), stop(0.45, SN, 0), stop(1, SH, 0.25)])
const WS = v('shadow', '#A8480A') // warm shade: yellow turns to amber, never to grey
// a whole crescent: outer circle (x, y, R), bitten by circle (u, w, r), both horns finished with a round tip of radius t
function crescent(x, y, R, u, w, r, t) {
  const A = R - t, B = r + t, D = Math.hypot(u - x, w - y), l = (A * A - B * B + D * D) / (2 * D), h = Math.sqrt(A * A - l * l)
  const ex = (u - x) / D, ey = (w - y) / D, tip = s => [x + ex * l - s * ey * h, y + ey * l + s * ex * h]
  const out = p => q(x + (p[0] - x) * R / A, y + (p[1] - y) * R / A), inn = p => q(u + (p[0] - u) * r / B, w + (p[1] - w) * r / B)
  const a = tip(1), b = tip(-1)
  return `M${out(a)}A${R} ${R} 0 1 1 ${out(b)}A${t} ${t} 0 0 1 ${inn(b)}A${r} ${r} 0 0 0 ${inn(a)}A${t} ${t} 0 0 1 ${out(a)}Z`
}
const BALL = rad(1, 0.26, 0.3, 0.86, [stop(0, SN, 0.7), stop(0.42, SN, 0), stop(0.6, WS, 0), stop(1, WS, 0.42)])
const MOONC = v('c1', '#FFCB3D')
const M = crescent(11.7, 11.6, 9.3, 16.1, 7.7, 6.9, 0.75)
export default function render() {
  return [['defs', {}, [BALL]],
    ...ground(12, 22.9, 7.4),
    ...solid(M, MOONC, { t: 0.8, n: 7, lights: [1], sh: WS }),
    shine('M4.1 11.6Q4.2 7 8 4.6', 0.75, 0.8),
  ]
}
