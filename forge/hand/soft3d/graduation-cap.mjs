// forge/hand/soft3d/graduation-cap.mjs — a midnight mortarboard: a flat square board with real thickness over a soft skull cap, a gold button and a gold tassel hanging off the right corner. Roles: board c1, cap c2, tassel c3. The lit rim keeps it readable on black.
const N = 'graduation-cap'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#14172A')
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
const BOARD = v('c1', '#4C5578'), CAP = v('c2', '#3A4263'), GOLD = v('c3', '#F2BC35')
const TOP = rp([[12, 3.6], [22, 8.6], [12, 13.6], [2, 8.6]], 0.7), SIDE = [1, 2, 3, 4, 5, 6].map(i => mv(TOP, 0, i / 5)).join(''), SK = 'M6.2 9.4L17.8 9.4L17.8 16.4C17.8 18.5 15.4 19.8 12 19.8C8.6 19.8 6.2 18.5 6.2 16.4Z'

export default function render() {
  return fin([
    ...ground(12, 21.4, 8.4),
    ...blk(SK, CAP, { g: 2, dy: 0.5 }),
    F('M6.2 11.6L12 14.5L17.8 11.6L17.8 13.4L12 16.3L6.2 13.4Z', SH, 0.4),
    F(SIDE, BOARD), F(SIDE, SH, 0.35),
    F(TOP, BOARD), F(TOP, u(0)),
    S('M2.8 8.4L12 3.9L14.4 5.1', SN, 0.45, 0.75, 'wm-shine'), S('M2.8 9L12 13.6L21.2 9', SN, 0.3, 0.35),
    S('M7.4 12.6L7.4 16.2', SN, 0.6, 0.35, 'wm-shine'),
    S('M12.2 8.9L19.4 10.3L19.4 15', SH, 0.9, 0.35, 'wm-a'),
    S('M12 8.5L19.2 9.9L19.2 14.8', GOLD, 0.85, 1, 'wm-a'),
    F(ell(12, 8.6, 1.3, 0.8), SH, 0.4), F(ell(12, 8.3, 1.3, 0.8), GOLD), F(ell(12, 8.3, 1.3, 0.8), u(1)),
    ...blk(rp([[18.3, 14.6], [20.1, 14.6], [20.9, 19], [17.5, 19]], 0.4), GOLD, { g: 2, dx: 0.2, dy: 0.3, cls: 'wm-a' }),
    S('M18.9 16.4L18.7 18.4M19.8 16.4L19.9 18.4', SH, 0.3, 0.4, 'wm-a'),
    F(ell(19.2, 14.3, 1.05, 0.9), GOLD, 1, 'wm-a'), F(ell(19.2, 14.3, 1.05, 0.9), u(1), 1, 'wm-a'),
  ])
}
