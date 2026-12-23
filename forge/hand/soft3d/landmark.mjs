// forge/hand/soft3d/landmark.mjs — a classical bank straight on: a stone pediment with a gold seal, four round columns in front of a shaded porch, and two steps. Roles: stone c1, porch c2, seal accent.
const N = 'landmark'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#4E4636')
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
const STONE = v('c1', '#EFE5D2'), PORCH = v('c2', '#A08F74'), GOLD = v('accent', '#F2B927'), COLS = [4.4, 8.6, 12.8, 17]

export default function render() {
  return fin([
    ...ground(12, 21.8, 10.2),
    F('M4.4 10L19.6 10L19.6 18.6L4.4 18.6Z', PORCH), F('M4.4 10L19.6 10L19.6 12L4.4 12Z', SH, 0.35),
    ...COLS.flatMap(x => blk(`M${x} 10.4L${f(x + 2.6)} 10.4L${f(x + 2.6)} 18.2L${x} 18.2Z`, STONE, { g: 2, dx: 0.25, dy: 0, n: 1 })),
    ...[9.9, 17.3].flatMap(y => blk(COLS.map(x => rr(x - 0.35, y, 3.3, 1.1, 0.4)).join(''), STONE, { g: 3, dx: 0.1, dy: 0.2, n: 1 })),
    ...blk(rr(3.2, 18.3, 17.6, 1.5, 0.4), STONE, { dx: 0.3, dy: 0.3 }), ...blk(rr(2, 19.7, 20, 1.6, 0.4), STONE, { dx: 0.3, dy: 0.4 }),
    ...blk(rp([[12, 2.2], [21.8, 8.6], [2.2, 8.6]], [0.8, 0.7, 0.7]), STONE, { dx: 0.3, dy: 0.4 }),
    S('M5.6 7.7L12 3.7L18.4 7.7Z', SH, 0.45, 0.3),
    ...blk(rr(2.2, 8, 19.6, 1.7, 0.5), STONE, { dx: 0.3, dy: 0.4 }),
    ...blk(ell(12, 6.2, 1.25), GOLD, { g: 1, dx: 0.1, dy: 0.2 }),
    S('M3.2 8.5L13 8.5', SN, 0.45, 0.95, 'wm-shine'), S('M6.2 6.5L11.4 3.1', SN, 0.45, 0.9, 'wm-shine'), S('M3 20.2L12 20.2', SN, 0.4, 0.9, 'wm-shine'),
  ])
}
