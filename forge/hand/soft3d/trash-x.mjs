// forge/hand/soft3d/trash-x.mjs — the family's slate waste bin seen straight on: tapered body under a wide lid with a raised red disc and a white x on its front. Roles: bin c1, disc c4. Motion: the disc pulses (wm-s) at 12 14.
const N = 'trash-x'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1F2738')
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
const BIN = v('c1', '#8794AB')
const BODY = rp([[5.2, 6.6], [18.8, 6.6], [17.6, 20.8], [6.4, 20.8]], [0.4, 0.4, 1.8, 1.8]), LID = rr(3.2, 5, 17.6, 2.7, 1.15)
const RED = v('c4', '#E5393F')

export default function render() {
  return fin([
    ...ground(12.2, 21.7, 8),
    ...blk(BODY, BIN, { g: 2, dx: 0.4, dy: 0.5 }),
    F('M5.3 7.7L18.7 7.7L18.6 8.9L5.4 8.9Z', SH, 0.32),
    ...tube('M9 5.4L9 4.1A1.3 1.3 0 0 1 10.3 2.8L13.7 2.8A1.3 1.3 0 0 1 15 4.1L15 5.4', BIN, 1.5, { cls: 'wm-a' }),
    ...blk(LID, BIN, { dy: 0.55, rim: 0.3 }),
    S('M4.5 5.9L12.5 5.9', SN, 0.55, 0.85, 'wm-shine'),
    ...badge('M-1.45 -1.45L1.45 1.45M1.45 -1.45L-1.45 1.45', RED, { cx: 12, cy: 14.3, r: 3.7, ring: false }),
  ])
}
