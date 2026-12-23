// forge/hand/soft3d/church.mjs — a white church straight on: a wide nave under a terracotta roof, a steeple with a tall pointed roof and a gold cross, a rose window and an arched wooden door. Roles: walls c1, roofs c2, cross c3, door c4. Motion: the cross glints (wm-s).
const N = 'church'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#4A2A20')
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
// a glass pane set into a wall
const pane = (d, c, cls) => [F(mv(d, -0.12, -0.25), SH, 0.4, cls), F(d, c, 1, cls), F(d, u(1), 1, cls)]
// lights: 0 face from the upper left, 1 rounded, 2 cylinder across, 3 top to bottom
const GR = [
  ['linearGradient', { id: id(0), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.4), stop(0.42, SN, 0.02), stop(0.62, SH, 0), stop(1, SH, 0.26)]],
  ['radialGradient', { id: id(1), cx: 0.34, cy: 0.28, r: 0.85 }, [stop(0, SN, 0.55), stop(0.42, SN, 0.05), stop(0.7, SH, 0), stop(1, SH, 0.32)]],
  ['linearGradient', { id: id(2), x1: 0, y1: 0, x2: 1, y2: 0 }, [stop(0, SN, 0.12), stop(0.22, SN, 0.42), stop(0.5, SN, 0), stop(0.65, SH, 0), stop(1, SH, 0.36)]],
  ['linearGradient', { id: id(3), x1: 0, y1: 0, x2: 0.15, y2: 1 }, [stop(0, SN, 0.42), stop(0.35, SN, 0.04), stop(0.62, SH, 0), stop(1, SH, 0.3)]],
]
// keep only the lights the drawing uses
const fin = o => { const s = JSON.stringify(o); return [['defs', {}, GR.filter(g => s.includes(`#${g[1].id})`))], ...o] }
const WALL = v('c1', '#F8EEDF'), ROOF = v('c2', '#C9593A'), GOLD = v('c3', '#F0B52E'), DOOR = v('c4', '#8A5A38'), GLASS = v('accent', '#74B4EA')
const ARCH = (x, y, w, h) => `M${f(x)} ${f(y + h)}L${f(x)} ${f(y + w / 2)}A${f(w / 2)} ${f(w / 2)} 0 0 1 ${f(x + w)} ${f(y + w / 2)}L${f(x + w)} ${f(y + h)}Z`

export default function render() {
  return fin([
    ...ground(12, 21.8, 10),
    ...blk(rp([[3.6, 15.4], [12, 11], [20.4, 15.4], [20.4, 21], [3.6, 21]], 0.3), WALL, { dx: 0.35, dy: 0.5 }),
    ...tube('M3 15.6L12 11.2L21 15.6', ROOF, 1.7),
    ...[5.2, 17].flatMap(x => pane(ARCH(x, 16.8, 1.8, 3), GLASS)),
    ...blk(rr(8.2, 9.4, 7.6, 11.6, 0.4), WALL, { dx: 0.35, dy: 0.5 }), F('M8.2 10L15.8 10L15.8 11.4L8.2 11.4Z', SH, 0.25),
    S('M12.1 1.5L12.1 5.4M10.6 2.9L13.6 2.9', SH, 1.1, 0.7, 'wm-s'), S('M12 1.3L12 5.2M10.5 2.7L13.5 2.7', GOLD, 1, 1, 'wm-s'),
    ...blk(rp([[12, 4.2], [16.8, 10.2], [7.2, 10.2]], [0.5, 0.6, 0.6]), ROOF, { dx: 0.25, dy: 0.4 }), S('M8.6 9.2L11.7 5.3', SN, 0.45, 0.6, 'wm-shine'),
    F(ell(12, 13.4, 1.65), SH, 0.4), F(ell(12, 13.5, 1.4), GLASS), F(ell(12, 13.5, 1.4), u(1)), S('M12 12.1L12 14.9M10.6 13.5L13.4 13.5', WALL, 0.35),
    F(ARCH(9.7, 16, 4.6, 5), SH, 0.45), F(ARCH(10.1, 16.4, 3.8, 4.6), DOOR), F(ARCH(10.1, 16.4, 3.8, 4.6), u(0)), S('M12 16.6L12 20.8', SH, 0.35, 0.6),
  ])
}
