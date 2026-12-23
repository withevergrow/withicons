// forge/hand/soft3d/cloud-rain-wind.mjs — wind-driven rain: the family cloud in a greyer rain blue, three whole blue raindrops blown
// aslant, and one bold pale wind curl sweeping under them, on a floor shadow. Roles (cloud-rain-wind palettes): cloud c1,
// rain c2, wind c4. Motion: cloud wm-k (float), rain and wind wm-a (pass).
const N = 'cloud-rain-wind'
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
const CLOUDC = v('c1', '#74AED6'), RAINC = v('c2', '#2F80ED'), WINDC = v('c4', '#A9D3F2')
const B = [[6.6, 8.6, 3.1], [12, 6.4, 4.5], [17.5, 9, 2.7]]
// a raindrop leaning by a degrees (turned about its belly)
const lean = (x, y, r, a) => { const c = Math.cos(a * Math.PI / 180), s = Math.sin(a * Math.PI / 180), t = (X, Y) => q(x + (X - x) * c - (Y - y) * s, y + (X - x) * s + (Y - y) * c)
  return drop(x, y, r).replace(/([MLQA])([^MLQAZ]*)/g, (m, k, g) => { const n = g.trim().split(/[\s,]+/).map(Number)
    return k + (k === 'A' ? n.slice(0, 5).join(' ') + ' ' + t(n[5], n[6]) : n.map((X, i) => i % 2 ? '' : t(X, n[i + 1])).filter(Boolean).join(' ')) }) }
const WIND = 'M3 20.8L18.1 20.8A2.2 2.2 0 1 0 16 17.9'
const AIR = lin(1, 0, 0, 0.3, 1, [stop(0, SN, 0.45), stop(0.6, SN, 0), stop(1, SH, 0.1)])
const tube = (d, w, col) => { const W = wall(d, 0.4, 3), s = (p, c, k, o = 1) => P(p, { fill: 'none', stroke: c, 'stroke-width': k, ...(o < 1 ? { 'stroke-opacity': o } : {}), 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, 'wm-a')
  return [s(W, col, w + 0.3), s(W, SH, w + 0.3, 0.3), s(d, col, w + 0.3), s(d, SH, w + 0.3, 0.3), s(d, col, w), s(d, url(1), w)] }
export default function render() {
  return [['defs', {}, [PUFF, DLIGHT, AIR]],
    ...ground(12, 23.1, 7.4, 0.45),
    ...cloud(B, CLOUDC),
    ...[[4.9, 16.8], [8.7, 16.8], [12.5, 16.8]].flatMap(([x, y]) => [...solid(lean(x, y, 1.2, -32), RAINC, { t: 0.3, n: 2, lights: [3], cls: 'wm-a', rim: 0.25 }), shine(arc([x, y, 1.2], 150, 215, 0.56), 0.36, 0.9)]),
    ...tube(WIND, 1.35, WINDC),
    shine('M3.2 20.5L11 20.5', 0.4, 0.85),
  ]
}
