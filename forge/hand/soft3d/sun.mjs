// forge/hand/soft3d/sun.mjs — a warm yellow glossy ball with eight whole orange rounded rays, on a floor shadow.
// Replaces the olive ball with red pegs. Roles (sun palettes): ball c1, rays c2.
// Motion: ball wm-k (pulse), rays wm-a (spin about 12,12).
const N = 'sun'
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
// a whole sun: ball radius r, eight rounded rays from r0 to r1
const ray = (x, y, a, r0, r1, w) => {
  const c = Math.cos(a * Math.PI / 180), s = Math.sin(a * Math.PI / 180), at = (l, o) => q(x + c * l - s * o, y + s * l + c * o), h = w / 2
  return `M${at(r0 + h, -h)}L${at(r1 - h, -h)}A${f(h)} ${f(h)} 0 0 1 ${at(r1 - h, h)}L${at(r0 + h, h)}A${f(h)} ${f(h)} 0 0 1 ${at(r0 + h, -h)}Z`
}
const BALL = rad(1, 0.36, 0.3, 0.78, [stop(0, SN, 0.75), stop(0.4, SN, 0), stop(0.6, WS, 0), stop(1, WS, 0.42)])
const RAY = lin(2, 0, 0, 1, 1, [stop(0, SN, 0.42), stop(0.6, SN, 0), stop(1, WS, 0.15)])
const SUNC = v('c1', '#FFC928'), RAYC = v('c2', '#FF9F1C')
export default function render() {
  return [['defs', {}, [BALL, RAY]],
    ...ground(12.2, 23, 7, 0.55),
    ...Array.from({ length: 8 }, (_, i) => ray(12, 12, i * 45, 6.9, 10.4, 2.3)).flatMap(d => solid(d, RAYC, { t: 0.42, n: 2, lights: [2], cls: 'wm-a', sh: WS, rim: 0.25 })),
    ...solid(ell(12, 12, 5.2), SUNC, { t: 0.6, n: 5, lights: [1], cls: 'wm-k', sh: WS, rim: 0.3 }),
    shine('M8.6 10.6Q9.3 8.6 11.3 8', 0.75, 0.85),
  ]
}
