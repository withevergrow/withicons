// forge/hand/soft3d/award.mjs — a gold seal with a scalloped edge and an embossed star, on two red ribbon tails. Roles: seal c1, ribbon c2. Motion: the tails sway (wm-a) from under the seal.
const N = 'award'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#6B4A08')
const SN = v('shine', '#FFFFFF')
const id = n => `wg-soft3d-${N}-${n}`
const u = n => `url(#${id(n)})`
const stop = (o, c, a) => ['stop', { offset: o, 'stop-color': c, 'stop-opacity': a }]
const P = (d, a, cls = 'wm-k') => ['path', { d, ...a, class: cls }]
const F = (d, c, op = 1, cls) => P(d, { fill: c, ...(op < 1 ? { 'fill-opacity': op } : {}) }, cls)
const S = (d, c, w, op = 1, cls) => P(d, { fill: 'none', stroke: c, 'stroke-width': f(w), ...(op < 1 ? { 'stroke-opacity': op } : {}), 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, cls)
const ell = (x, y, rx, ry = rx) => `M${f(x - rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x + rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x - rx)} ${f(y)}Z`
// a polygon with rounded corners (one radius, or one per corner)
const rp = (pts, r) => pts.map((p, i) => {
  const a = pts.at(i - 1), b = pts[(i + 1) % pts.length], k = Array.isArray(r) ? r[i] : r
  const to = q => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]), t = Math.min(k, l / 2) / l; return `${f(p[0] + (q[0] - p[0]) * t)} ${f(p[1] + (q[1] - p[1]) * t)}` }
  return `${i ? 'L' : 'M'}${to(a)}Q${f(p[0])} ${f(p[1])} ${to(b)}`
}).join('') + 'Z'
// run a point function over an absolute M L C Q A Z path (arcs keep their radii)
const map = (d, fn) => d.replace(/([MLCQA])([^MLCQAZ]*)/g, (m, c, s) => {
  const n = s.trim().split(/[\s,]+/).map(Number), o = [], k = c === 'A' ? 5 : 0
  for (let i = 0; i < n.length; i += k + 2) o.push(...n.slice(i, i + k), ...fn(n[i + k], n[i + k + 1]).map(f))
  return c + o.join(' ')
})
const mv = (d, dx, dy) => map(d, (x, y) => [x + dx, y + dy])
// mirror about x = 12
const mx = d => map(d, (x, y) => [24 - x, y]).replace(/A([\d.]+) ([\d.]+) 0 (\d) (\d)/g, (m, a, b, l, w) => `A${a} ${b} 0 ${l} ${1 - w}`)
const star = (cx, cy, ro, ri) => 'M' + Array.from({ length: 10 }, (_, i) => { const a = Math.PI * (i / 5 - 0.5), r = i % 2 ? ri : ro; return `${f(cx + r * Math.cos(a))} ${f(cy + r * Math.sin(a))}` }).join('L') + 'Z'
const ground = (cx, cy, rx) => [[1, 0.06], [0.8, 0.08], [0.58, 0.11]].map(([k, o]) => F(ell(cx, cy, rx * k, 1.2 * k), SH, o, 'wm-shadow'))
// a solid: thickness to the lower right (colour + shade), the face, its light g, a thin rim
const blk = (d, c, { dx = 0.45, dy = 0.7, g = 0, rim = 0.25, cls, n = 3 } = {}) => {
  const W = Array.from({ length: n }, (_, i) => mv(d, dx * (i + 1) / n, dy * (i + 1) / n)).join('')
  return [...(dx || dy ? [F(W, c, 1, cls), F(W, SH, 0.42, cls)] : []), F(d, c, 1, cls), F(d, u(g), 1, cls), ...(rim ? [S(d, SH, 0.35, rim, cls)] : [])]
}
// lights: 0 face from the upper left, 1 rounded, 2 cylinder across, 3 top to bottom
const GR = [
  ['linearGradient', { id: id(0), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.4), stop(0.42, SN, 0.02), stop(0.62, SH, 0), stop(1, SH, 0.26)]],
  ['radialGradient', { id: id(1), cx: 0.34, cy: 0.28, r: 0.85 }, [stop(0, SN, 0.55), stop(0.42, SN, 0.05), stop(0.7, SH, 0), stop(1, SH, 0.32)]],
  ['linearGradient', { id: id(2), x1: 0, y1: 0, x2: 1, y2: 0 }, [stop(0, SN, 0.12), stop(0.22, SN, 0.42), stop(0.5, SN, 0), stop(0.65, SH, 0), stop(1, SH, 0.36)]],
  ['linearGradient', { id: id(3), x1: 0, y1: 0, x2: 0.15, y2: 1 }, [stop(0, SN, 0.42), stop(0.35, SN, 0.04), stop(0.62, SH, 0), stop(1, SH, 0.3)]],
]
// keep only the lights the drawing uses
const fin = o => { const s = JSON.stringify(o); return [['defs', {}, GR.filter(g => s.includes(`#${g[1].id})`))], ...o] }
const GOLD = v('c1', '#F2B927'), RED = v('c2', '#DB3440')
const SEAL = 'M' + Array.from({ length: 13 }, (_, i) => { const a = i * Math.PI / 6, q = n => f(n); return (i ? 'A1.9 1.9 0 0 1 ' : '') + `${q(12 + 6.5 * Math.cos(a))} ${q(9 + 6.5 * Math.sin(a))}` }).join('') + 'Z'
const TAIL = rp([[7.4, 12.5], [12.2, 13.8], [10.3, 21.6], [8.3, 19.5], [5.4, 20.4]], 0.4)

export default function render() {
  return fin([
    ...ground(12, 21.7, 7.5),
    ...[TAIL, mx(TAIL)].flatMap(d => blk(d, RED, { dx: 0.3, dy: 0.5, cls: 'wm-a' })),
    F(mv(ell(12, 9, 6.6), 0.3, 1.3), SH, 0.25, 'wm-a'),
    ...blk(SEAL, GOLD, { g: 1 }),
    S(ell(12, 9, 5), SH, 0.7, 0.3), S(ell(12.1, 9.25, 5), SN, 0.35, 0.6),
    F(ell(12, 9, 4.7), GOLD), F(ell(12, 9, 4.7), u(1)),
    F(mv(star(12, 9.1, 3.3, 1.5), 0.2, 0.4), SH, 0.4), F(star(12, 9.1, 3.3, 1.5), GOLD), F(star(12, 9.1, 3.3, 1.5), SN, 0.62),
    S('M6.2 7.6A6 6 0 0 1 9.4 3.6', SN, 0.6, 0.85, 'wm-shine'),
  ])
}
