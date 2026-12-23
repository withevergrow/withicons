// forge/hand/soft3d/castle.mjs — a fairy-tale castle straight on: two round stone towers with blue cone roofs and flags, a battlemented wall between them and an arched wooden gate. Roles: stone c1, roofs c2, gate c3.
const N = 'castle'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#2B3142')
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
const STONE = v('c1', '#C5CBD6'), ROOF = v('c2', '#4A78D6'), GATE = v('c3', '#8A5A38'), WIN = v('ink', '#39415A'), FLAG = v('accent', '#F05A4F')
const WALLD = 'M6.4 12.4L8 12.4L8 10.4L10 10.4L10 12.4L11 12.4L11 10.4L13 10.4L13 12.4L14 12.4L14 10.4L16 10.4L16 12.4L17.6 12.4L17.6 21L6.4 21Z'

export default function render() {
  return fin([
    ...ground(12, 21.8, 10.6),
    ...blk(WALLD, STONE, { dx: 0.2, dy: 0.45 }),
    ...[5, 19].flatMap(x => [S(`M${x} 1.1L${x} 4`, WIN, 0.45), F(`M${x} 1L${x + 2.2} 1.8L${x} 2.6Z`, FLAG),
      ...blk(rr(x - 2.8, 9.4, 5.6, 11.6, 0.5), STONE, { g: 2, dx: 0.3, dy: 0.5 }), F(`M${f(x - 2.8)} 9.8L${f(x + 2.8)} 9.8L${f(x + 2.8)} 11.4L${f(x - 2.8)} 11.4Z`, SH, 0.28),
      ...blk(rp([[x, 3], [x + 3.7, 10], [x - 3.7, 10]], [0.5, 0.7, 0.7]), ROOF, { g: 2, dx: 0.2, dy: 0.4 }), S(`M${f(x - 2.3)} 8.6L${f(x - 0.3)} 4.7`, SN, 0.5, 0.6, 'wm-shine'),
      F(`M${x - 0.8} 15.6L${x - 0.8} 13.8A0.8 0.8 0 0 1 ${x + 0.8} 13.8L${x + 0.8} 15.6Z`, WIN), S(`M${f(x + 0.4)} 18L${f(x + 1.5)} 18M${f(x - 1.7)} 17.4L${f(x - 0.9)} 17.4`, SH, 0.5, 0.25)]),
    F('M8.9 21L8.9 17.6A3.1 3.1 0 0 1 15.1 17.6L15.1 21Z', SH, 0.5), F('M9.5 21L9.5 17.7A2.5 2.5 0 0 1 14.5 17.7L14.5 21Z', GATE), F('M9.5 21L9.5 17.7A2.5 2.5 0 0 1 14.5 17.7L14.5 21Z', u(0)), S('M12 15.4L12 20.8M10.7 16L10.7 20.8M13.3 16L13.3 20.8', SH, 0.35, 0.5),
    S('M8.4 10.9L9.6 10.9M11.4 10.9L12.6 10.9M14.4 10.9L15.6 10.9', SN, 0.45, 0.9, 'wm-shine'),
  ])
}
