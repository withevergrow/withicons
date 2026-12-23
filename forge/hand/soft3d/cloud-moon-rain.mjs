// forge/hand/soft3d/cloud-moon-rain.mjs — a whole warm yellow crescent behind the family cloud in a greyer rain blue, three whole
// blue raindrops below; the cloud overlaps the moon with only a soft contact shadow. Roles (cloud-moon-rain palettes): cloud c1,
// moon c2, rain c3. Motion: cloud wm-k (float), moon wm-a (breathes), raindrops wm-s (drop).
const N = 'cloud-moon-rain'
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
// cloud outline: bumps (x, y, r) on a flat base, joined where neighbouring circles cross
function cloudD(B) {
  const cross = (a, b) => {
    const [x0, y0, r0] = a, [x1, y1, r1] = b, dx = x1 - x0, dy = y1 - y0, d = Math.hypot(dx, dy)
    const l = (r0 * r0 - r1 * r1 + d * d) / (2 * d), h = Math.sqrt(r0 * r0 - l * l), mx = x0 + dx * l / d, my = y0 + dy * l / d
    const p = [mx + dy * h / d, my - dx * h / d], o = [mx - dy * h / d, my + dx * h / d]
    return p[1] < o[1] ? p : o
  }
  const ang = (c, p) => Math.atan2(p[1] - c[1], p[0] - c[0]), n = B.length
  const pts = [[B[0][0], B[0][1] + B[0][2]], ...B.slice(1).map((b, i) => cross(B[i], b)), [B[n - 1][0], B[n - 1][1] + B[n - 1][2]]]
  let d = `M${q(...pts[0])}`
  for (let i = 0; i < n; i++) {
    const c = B[i]
    let s = ang(c, pts[i + 1]) - ang(c, pts[i]); while (s < 0) s += Math.PI * 2
    d += `A${c[2]} ${c[2]} 0 ${s > Math.PI ? 1 : 0} 1 ${q(...pts[i + 1])}`
  }
  return d + 'Z'
}
// the two glints of the family: along the left bump and over the crown
const arc = ([x, y, r], a, b, k = 0.8) => { const p = t => q(x + r * k * Math.cos(t * Math.PI / 180), y + r * k * Math.sin(t * Math.PI / 180)); return `M${p(a)}A${f(r * k)} ${f(r * k)} 0 0 1 ${p(b)}` }
const cloud = (B, col, t = 0.7) => [...solid(cloudD(B), col, { t, lights: [0] }), shine(arc(B[0], 172, 252), 0.6, 0.65), shine(arc(B[1], 222, 278, 0.87), 0.6, 0.7)]
// a whole raindrop: soft tip at the top, belly circle (x, y, r)
const drop = (x, y, r) => `M${q(x - 0.16, y - r * 2.15)}Q${q(x, y - r * 2.4)} ${q(x + 0.16, y - r * 2.15)}Q${q(x + r * 0.98, y - r * 0.75)} ${q(x + r, y)}A${f(r)} ${f(r)} 0 0 1 ${q(x - r, y)}Q${q(x - r * 0.98, y - r * 0.75)} ${q(x - 0.16, y - r * 2.15)}Z`
const DLIGHT = rad(3, 0.36, 0.5, 0.75, [stop(0, SN, 0.45), stop(0.45, SN, 0), stop(1, SH, 0.3)])
const rain = (list, col, cls) => list.flatMap(([x, y, r]) => [...solid(drop(x, y, r), col, { t: 0.3, n: 2, lights: [3], cls, rim: 0.25 }), shine(arc([x, y, r], 172, 238, 0.56), 0.4, 0.9)])
const MOONC = v('c2', '#FFCB3D'), CLOUDC = v('c1', '#74AED6'), RAINC = v('c3', '#2F80ED')
const M = crescent(7.9, 7.1, 5.7, 10.7, 4.7, 4.2, 0.5)
const B = [[8.7, 11.5, 2.9], [13.6, 9.2, 4.2], [18.5, 11.9, 2.5]]
const CONTACT = rad(4, 13.6, 9.2, 5.9, [stop(0, WS, 0.5), stop(0.71, WS, 0.5), stop(1, WS, 0)], true), CONTACT2 = rad(5, 8.7, 11.5, 4.6, [stop(0, WS, 0.5), stop(0.63, WS, 0.5), stop(1, WS, 0)], true)
export default function render() {
  return [['defs', {}, [PUFF, BALL, DLIGHT, CONTACT, CONTACT2]],
    ...ground(13.4, 23, 6.8, 0.5),
    ...solid(M, MOONC, { t: 0.5, n: 5, lights: [1, 4, 5], cls: 'wm-a', sh: WS, rim: 0.3 }),
    shine('M3.4 6.9Q3.6 4.4 5.7 3', 0.55, 0.8),
    ...cloud(B, CLOUDC),
    ...rain([[9, 19.6, 1.35], [13.6, 20.9, 1.35], [18.2, 19.6, 1.35]], RAINC, 'wm-s'),
  ]
}
