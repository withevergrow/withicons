// forge/hand/soft3d/house-plus.mjs — the family's cream house with a terracotta roof seen straight on, with a raised green plus disc on its front. Roles: walls c1, roof c2, disc accent. Motion: the disc pulses (wm-s) at 12 14.5.
const N = 'house-plus'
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
// the family badge: a small raised 3D disc on a white ring, with a white glyph in a soft dark edge (survives pale disc colours)
const badge = (glyph, col, { cx = 17.8, cy = 17.6, r = 4.3, cls = 'wm-s', w = 1.3, ring = true } = {}) => [F(ell(cx + 0.35, cy + 0.65, r + 0.45), SH, 0.3, cls),
  ...(ring ? [F(ell(cx, cy, r + 0.55), SN, 1, cls)] : []), F(ell(cx + 0.2, cy + 0.45, r), col, 1, cls), F(ell(cx + 0.2, cy + 0.45, r), SH, 0.42, cls), F(ell(cx, cy, r), col, 1, cls), F(ell(cx, cy, r), u(1), 1, cls),
  S(mv(glyph, cx, cy), SH, w + 0.6, 0.34, cls), S(mv(glyph, cx + 0.14, cy + 0.26), SH, w, 0.28, cls), S(mv(glyph, cx, cy), SN, w, 1, cls)]
// lights: 0 face from the upper left, 1 rounded, 2 cylinder across, 3 top to bottom
const GR = [
  ['linearGradient', { id: id(0), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.4), stop(0.42, SN, 0.02), stop(0.62, SH, 0), stop(1, SH, 0.26)]],
  ['radialGradient', { id: id(1), cx: 0.34, cy: 0.28, r: 0.85 }, [stop(0, SN, 0.55), stop(0.42, SN, 0.05), stop(0.7, SH, 0), stop(1, SH, 0.32)]],
  ['linearGradient', { id: id(2), x1: 0, y1: 0, x2: 1, y2: 0 }, [stop(0, SN, 0.12), stop(0.22, SN, 0.42), stop(0.5, SN, 0), stop(0.65, SH, 0), stop(1, SH, 0.36)]],
  ['linearGradient', { id: id(3), x1: 0, y1: 0, x2: 0.15, y2: 1 }, [stop(0, SN, 0.42), stop(0.35, SN, 0.04), stop(0.62, SH, 0), stop(1, SH, 0.3)]],
]
// keep only the lights the drawing uses
const fin = o => { const s = JSON.stringify(o); return [['defs', {}, GR.filter(g => s.includes(`#${g[1].id})`))], ...o] }
const WALL = v('c1', '#F8E9D2'), ROOF = v('c2', '#CF5F3C'), COL = v('accent', '#2EB56B')

export default function render() {
  return fin([
    ...ground(12, 21.8, 9.4),
    ...blk(rr(15.6, 4, 2.6, 5, 0.4), WALL, { dx: 0.25, dy: 0.2 }), ...blk(rr(15.2, 3.4, 3.4, 1.3, 0.4), ROOF, { dx: 0.15, dy: 0.25 }),
    ...blk(rp([[4.4, 10], [12, 4], [19.6, 10], [19.6, 21], [4.4, 21]], [0.6, 0.6, 0.6, 1.2, 1.2]), WALL, { dx: 0.45, dy: 0.5 }),
    F('M4.4 11L12 5L19.6 11L19.6 13.2L12 7.2L4.4 13.2Z', SH, 0.22),
    ...tube('M3 11.2L12 4.1L21 11.2', ROOF, 2.6),
    S('M5.3 13.6L5.3 19.4', SN, 0.5, 0.8, 'wm-shine'),
    ...badge('M-2 0L2 0M0 -2L0 2', COL, { cx: 12, cy: 14.9, r: 4, ring: false }),
  ])
}
