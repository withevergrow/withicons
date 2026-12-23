// forge/hand/soft3d/school.mjs — a brick schoolhouse straight on: a gabled centre with a clock and an arched door, two wings with windows under cream trim, and a flag on the roof. Roles: brick c1, trim c2, roof c3, flag c4. Motion: the flag flutters (wm-a).
const N = 'school'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#55200F')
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
const BRICK = v('c1', '#D8643F'), TRIM = v('c2', '#FBEFDC'), ROOF = v('c3', '#46536E'), FLAG = v('c4', '#F7C035'), GLASS = v('accent', '#A7D8F5')

export default function render() {
  return fin([
    ...ground(12, 21.8, 10.4),
    S('M12.1 1.9L12.1 6.6', ROOF, 0.8, 1, 'wm-a'),
    ...blk('M12.4 1.6C13.8 1 14.8 2.4 17 1.7L17 4.9C14.8 5.6 13.8 4.2 12.4 4.8Z', FLAG, { dx: 0.15, dy: 0.3, cls: 'wm-a' }),
    ...[1.8, 15.6].flatMap(x => [...blk(rr(x, 12, 6.6, 9, 0.5), BRICK, { dx: 0.3, dy: 0.5 }), ...blk(rr(x - 0.4, 11, 7.4, 1.8, 0.7), ROOF, { dx: 0.15, dy: 0.3 })]),
    ...[3.2, 17.4].flatMap(x => [F(rr(x - 0.4, 14.1, 4, 4.2, 0.5), TRIM), ...pane(rr(x, 14.5, 3.2, 3.4, 0.3), GLASS), S(`M${f(x + 1.6)} 14.5L${f(x + 1.6)} 17.9`, TRIM, 0.45)]),
    ...blk(rp([[7, 9.4], [12, 6], [17, 9.4], [17, 21], [7, 21]], 0.4), BRICK, { dx: 0.35, dy: 0.5 }),
    ...tube('M6.4 10.2L12 6.2L17.6 10.2', ROOF, 1.7),
    F(ell(12.1, 11.65, 2.15), SH, 0.4), F(ell(12, 11.4, 2.1), TRIM), S('M12 10.2L12 11.5L12.9 12.1', ROOF, 0.55),
    F('M9.4 21L9.4 17.6A2.6 2.6 0 0 1 14.6 17.6L14.6 21Z', TRIM), F('M10 21L10 17.7A2 2 0 0 1 14 17.7L14 21Z', ROOF), F('M10 21L10 17.7A2 2 0 0 1 14 17.7L14 21Z', u(0)), S('M12 16L12 20.8', SN, 0.35, 0.5),
  ])
}
