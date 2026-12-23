// forge/hand/soft3d/zap-off.mjs: the bolt of zap.mjs switched off: grey, with the small red off badge overlapping its lower-right edge.
const N = 'zap-off'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#242B3A')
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
const BOLT = rp([[14.2, 2.2], [4.6, 13.2], [10.7, 13.2], [8.9, 21], [19.2, 9.4], [12.7, 9.4]], [0.7, 0.9, 0.5, 0.7, 0.9, 0.5])
const GREY = v('c1', '#98A3B5')

// the "off" badge (same as camera-off): a glossy red button with a white bar, standing in front of the whole object
const RED = v('accent', '#E8392E')
const badge = (cx, cy, r = 3.3) => {
  const d = ell(cx, cy, r), w = [1, 2, 3].map(n => mv(d, n * 0.12, n * 0.22)).join('')
  return [
    P(ell(cx + 0.45, cy + 0.85, r + 0.3), { fill: SH, 'fill-opacity': 0.14 }, 'wm-s'), P(ell(cx + 0.25, cy + 0.5, r + 0.1), { fill: SH, 'fill-opacity': 0.16 }, 'wm-s'),
    P(ell(cx, cy, r + 0.55), { fill: SN, 'fill-opacity': 0.92 }, 'wm-s'),
    P(w, { fill: RED }, 'wm-s'), P(w, { fill: SH, 'fill-opacity': 0.3 }, 'wm-s'), P(d, { fill: RED }, 'wm-s'), P(d, { fill: u(1) }, 'wm-s'),
    S(`M${f(cx - r * 0.5)} ${f(cy + r * 0.5)}L${f(cx + r * 0.5)} ${f(cy - r * 0.5)}`, SH, 1.35, 0.25, 'wm-s'),
    S(`M${f(cx - r * 0.52)} ${f(cy + r * 0.42)}L${f(cx + r * 0.48)} ${f(cy - r * 0.58)}`, SN, 1.3, 1, 'wm-s'),
    S(`M${f(cx - r * 0.62)} ${f(cy - r * 0.2)}A${f(r * 0.68)} ${f(r * 0.68)} 0 0 1 ${f(cx - r * 0.15)} ${f(cy - r * 0.66)}`, SN, 0.45, 0.55, 'wm-shine'),
  ]
}
export default function render() {
  return fin([
    ...ground(12, 21.8, 6.6),
    ...blk(BOLT, GREY, { dx: 0.75, dy: 0.75, rim: 0.2, n: 8 }),
    S('M13.2 4.2L6.3 12.1', SN, 0.7, 0.9, 'wm-shine'), S('M13.3 10.2L17.4 10.2', SN, 0.5, 0.6, 'wm-shine'),
    S('M10.2 18.6L16.6 11.4', SH, 0.45, 0.2),
    ...badge(16.3, 16.8),
  ])
}
