// forge/hand/soft3d/cash-register.mjs — a shop till straight on: a green lit display on a post, a sloping key deck with two rows of white keys, and a dark cash drawer with a steel pull. Roles: till c1, drawer c2, display c3. Motion: display and keys nod (wm-a).
const N = 'cash-register'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1E2A3C')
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
// lights: 0 face from the upper left, 1 rounded, 2 cylinder across, 3 top to bottom
const GR = [
  ['linearGradient', { id: id(0), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.4), stop(0.42, SN, 0.02), stop(0.62, SH, 0), stop(1, SH, 0.26)]],
  ['radialGradient', { id: id(1), cx: 0.34, cy: 0.28, r: 0.85 }, [stop(0, SN, 0.55), stop(0.42, SN, 0.05), stop(0.7, SH, 0), stop(1, SH, 0.32)]],
  ['linearGradient', { id: id(2), x1: 0, y1: 0, x2: 1, y2: 0 }, [stop(0, SN, 0.12), stop(0.22, SN, 0.42), stop(0.5, SN, 0), stop(0.65, SH, 0), stop(1, SH, 0.36)]],
  ['linearGradient', { id: id(3), x1: 0, y1: 0, x2: 0.15, y2: 1 }, [stop(0, SN, 0.42), stop(0.35, SN, 0.04), stop(0.62, SH, 0), stop(1, SH, 0.3)]],
]
// keep only the lights the drawing uses
const fin = o => { const s = JSON.stringify(o); return [['defs', {}, GR.filter(g => s.includes(`#${g[1].id})`))], ...o] }
const TILL = v('c1', '#5B8DEF'), DARK = v('c2', '#39455E'), LED = v('c3', '#7DE3A0'), KEY = v('tint', '#FFFFFF'), STEEL = v('c4', '#C7CEDA')

export default function render() {
  return fin([
    ...ground(12.1, 21.9, 10),
    ...blk(rr(10.6, 6.4, 2.8, 4, 0.3), DARK, { g: 2, dx: 0.2, dy: 0, cls: 'wm-a' }),
    ...blk(rr(6, 2.2, 12, 5.4, 1.2), TILL, { dx: 0.35, dy: 0.5, cls: 'wm-a' }), F(rr(7.2, 3.4, 9.6, 3, 0.6), DARK, 1, 'wm-a'),
    S('M11.4 4.9L12.2 4.9M13.6 4.9L15.4 4.9', LED, 1.05, 1, 'wm-a'), S('M8.6 4.9L9.2 4.9', LED, 1.05, 0.5, 'wm-a'),
    ...blk(rp([[5.4, 9.2], [18.6, 9.2], [21, 16.4], [3, 16.4]], [1, 1, 0.5, 0.5]), TILL, { g: 0, dx: 0.4, dy: 0.4 }),
    ...[[11.2, 7], [13.7, 6.4]].flatMap(([y, x0]) => [0, 1, 2, 3].flatMap(i => { const k = rr(x0 + i * (24 - 2 * x0 - 1.9) / 3, y, 1.9, 1.5, 0.45); return [F(mv(k, 0.12, 0.4), SH, 0.55, 'wm-a'), F(k, KEY, 1, 'wm-a')] })),
    ...blk(rr(2, 16, 20, 5, 1.1), DARK, { dx: 0.35, dy: 0.5, g: 3 }), ...blk(rr(8.6, 17.8, 6.8, 1.4, 0.7), STEEL, { dx: 0.15, dy: 0.3 }),
    S('M6.2 9.9L12.4 9.9', SN, 0.45, 0.85, 'wm-shine'), S('M3.2 16.8L9 16.8', SN, 0.4, 0.6, 'wm-shine'), S('M7.2 2.8L11.6 2.8', SN, 0.45, 0.85, 'wm-shine'),
  ])
}
