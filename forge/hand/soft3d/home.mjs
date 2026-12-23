// forge/hand/soft3d/home.mjs — the family's cream house with a terracotta roof and chimney seen straight on, with a panelled wooden door on its step and a round window in the gable. Roles: roof c1, door c2, walls c3, glass c4, knob accent.
const N = 'home'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#5A2A16')
const SN = v('shine', '#FFFFFF')
const id = n => `wg-soft3d-${N}-${n}`
const u = n => `url(#${id(n)})`
const stop = (o, c, a) => ['stop', { offset: o, 'stop-color': c, 'stop-opacity': a }]
const P = (d, a, cls = 'wm-k') => ['path', { d, ...a, class: cls }]
const F = (d, c, op = 1, cls) => P(d, { fill: c, ...(op < 1 ? { 'fill-opacity': op } : {}) }, cls)
const S = (d, c, w, op = 1, cls) => P(d, { fill: 'none', stroke: c, 'stroke-width': f(w), ...(op < 1 ? { 'stroke-opacity': op } : {}), 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, cls)
const ell = (x, y, rx, ry = rx) => `M${f(x - rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x + rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x - rx)} ${f(y)}Z`
const rr = (x, y, w, h, r) => `M${f(x + r)} ${f(y)}L${f(x + w - r)} ${f(y)}A${r} ${r} 0 0 1 ${f(x + w)} ${f(y + r)}L${f(x + w)} ${f(y + h - r)}A${r} ${r} 0 0 1 ${f(x + w - r)} ${f(y + h)}L${f(x + r)} ${f(y + h)}A${r} ${r} 0 0 1 ${f(x)} ${f(y + h - r)}L${f(x)} ${f(y + r)}A${r} ${r} 0 0 1 ${f(x + r)} ${f(y)}Z`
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
const ground = (cx, cy, rx) => [[1, 0.06], [0.8, 0.08], [0.58, 0.11]].map(([k, o]) => F(ell(cx, cy, rx * k, 1.2 * k), SH, o, 'wm-shadow'))
// a solid: thickness to the lower right (colour + shade), the face, its light g, a thin rim
const blk = (d, c, { dx = 0.45, dy = 0.7, g = 0, rim = 0.25, cls, n = 3 } = {}) => {
  const W = Array.from({ length: n }, (_, i) => mv(d, dx * (i + 1) / n, dy * (i + 1) / n)).join('')
  return [...(dx || dy ? [F(W, c, 1, cls), F(W, SH, 0.42, cls)] : []), F(d, c, 1, cls), F(d, u(g), 1, cls), ...(rim ? [S(d, SH, 0.35, rim, cls)] : [])]
}
// a round bar along a centre line: thickness, body, shaded underside, lit upper edge
const tube = (d, c, w, { cls, sh = 0.7 } = {}) => [S(mv(d, 0.3, 0.5), c, w, 1, cls), S(mv(d, 0.3, 0.5), SH, w, 0.45, cls), S(d, SH, w + 0.25, 0.35, cls), S(d, c, w, 1, cls),
  S(mv(d, w * 0.1, w * 0.14), SH, w * 0.62, 0.14, cls), S(mv(d, -w * 0.08, -w * 0.1), c, w * 0.6, 1, cls), S(mv(d, -w * 0.17, -w * 0.19), SN, w * 0.2, sh, 'wm-shine')]
// lights: 0 face from the upper left, 1 rounded, 2 cylinder across, 3 top to bottom
const GR = [
  ['linearGradient', { id: id(0), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.4), stop(0.42, SN, 0.02), stop(0.62, SH, 0), stop(1, SH, 0.26)]],
  ['radialGradient', { id: id(1), cx: 0.34, cy: 0.28, r: 0.85 }, [stop(0, SN, 0.55), stop(0.42, SN, 0.05), stop(0.7, SH, 0), stop(1, SH, 0.32)]],
  ['linearGradient', { id: id(2), x1: 0, y1: 0, x2: 1, y2: 0 }, [stop(0, SN, 0.12), stop(0.22, SN, 0.42), stop(0.5, SN, 0), stop(0.65, SH, 0), stop(1, SH, 0.36)]],
  ['linearGradient', { id: id(3), x1: 0, y1: 0, x2: 0.15, y2: 1 }, [stop(0, SN, 0.42), stop(0.35, SN, 0.04), stop(0.62, SH, 0), stop(1, SH, 0.3)]],
]
// keep only the lights the drawing uses
const fin = o => { const s = JSON.stringify(o); return [['defs', {}, GR.filter(g => s.includes(`#${g[1].id})`))], ...o] }
const ROOF = v('c1', '#CF5F3C'), DOOR = v('c2', '#8A5A38'), WALL = v('c3', '#F8E9D2'), GLASS = v('tint', '#8CC7F0'), KNOB = v('accent', '#FFC83D')
const D = 'M9.3 20.9L9.3 15.4A1.6 1.6 0 0 1 10.9 13.8L13.1 13.8A1.6 1.6 0 0 1 14.7 15.4L14.7 20.9Z'

export default function render() {
  return fin([
    ...ground(12, 21.8, 9.4),
    ...blk(rr(15.6, 4, 2.6, 5, 0.4), WALL, { dx: 0.25, dy: 0.2 }), ...blk(rr(15.2, 3.4, 3.4, 1.3, 0.4), ROOF, { dx: 0.15, dy: 0.25 }),
    ...blk(rp([[4.4, 10], [12, 4], [19.6, 10], [19.6, 21], [4.4, 21]], [0.6, 0.6, 0.6, 1.2, 1.2]), WALL, { dx: 0.45, dy: 0.5 }),
    F('M4.4 11L12 5L19.6 11L19.6 13.2L12 7.2L4.4 13.2Z', SH, 0.22),
    ...tube('M3 11.2L12 4.1L21 11.2', ROOF, 2.6),
    S('M5.3 13.6L5.3 19.4', SN, 0.5, 0.8, 'wm-shine'),
    F(ell(12.1, 10.35, 2), SH, 0.4), F(ell(12, 10.2, 1.9), SN), F(ell(12, 10.2, 1.35), GLASS), F(ell(12, 10.2, 1.35), u(1)), S('M12 8.9L12 11.5M10.7 10.2L13.3 10.2', SN, 0.35),
    F(map(D, (x, y) => [12 + (x - 12) * 1.24, 20.9 + (y - 20.9) * 1.09]), SH, 0.42),
    F(D, DOOR, 1, 'wm-a'), F(D, u(0), 1, 'wm-a'),
    S(rr(10.5, 15.1, 3, 1.5, 0.4) + rr(10.5, 17.6, 3, 2, 0.4), SH, 0.4, 0.45, 'wm-a'), S('M10 19.4L10 15.6', SN, 0.35, 0.5, 'wm-a'),
    F(ell(13.95, 17.3, 0.5), KNOB, 1, 'wm-a'),
    ...blk(rr(8.1, 20.2, 7.8, 1.3, 0.5), WALL, { dx: 0.15, dy: 0.25, rim: 0.35 }),
  ])
}
