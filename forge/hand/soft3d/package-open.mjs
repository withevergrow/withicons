// forge/hand/soft3d/package-open.mjs — the family's cardboard box opened: a lit front, a dark inside and four flaps folded back, the tape cut in two. Roles: card c1, flaps c3, inside c2, tape c4.
const N = 'package-open'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#6E4218')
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
// mirror about x = 12
const mx = d => map(d, (x, y) => [24 - x, y]).replace(/A([\d.]+) ([\d.]+) 0 (\d) (\d)/g, (m, a, b, l, w) => `A${a} ${b} 0 ${l} ${1 - w}`)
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
const BOX = v('c1', '#D9A066'), FLAP = v('c3', '#E9BE8A'), IN = v('c2', '#7A4B22'), TAPE = v('c4', '#F6E3BF')
const LEFT = rp([[6.2, 7.6], [4, 11.2], [0.7, 9], [3.2, 5.4]], 0.4), FRONT = rr(4, 10.8, 16, 10.1, 0.8)
const BACK = rp([[6, 7.9], [18, 7.9], [17, 3.4], [7, 3.4]], 0.5), LIP = rp([[4, 11.2], [20, 11.2], [18.9, 15], [5.1, 15]], 0.5)

export default function render() {
  return fin([
    ...ground(12.2, 21.7, 9.4),
    ...blk(BACK, FLAP, { dx: 0.3, dy: 0.3 }), F(BACK, SH, 0.12),
    F('M10.7 3.4L13.3 3.4L13.4 7.9L10.6 7.9Z', TAPE), F('M10.7 3.4L13.3 3.4L13.4 7.9L10.6 7.9Z', SH, 0.1),
    F(rp([[4, 11.4], [6.2, 7.6], [17.8, 7.6], [20, 11.4]], 0.2), IN), F('M6.2 7.6L17.8 7.6L18.6 9L5.4 9Z', SH, 0.35),
    ...blk(LEFT, FLAP, { dx: 0.2, dy: 0.5 }), ...blk(mx(LEFT), FLAP, { dx: 0.2, dy: 0.5 }), F(mx(LEFT), SH, 0.14),
    ...blk(FRONT, BOX, { dx: 0.5, dy: 0.6 }),
    F(mv(LIP, 0.2, 0.7), SH, 0.3), ...blk(LIP, FLAP, { dx: 0.1, dy: 0.3 }),
    F('M10.6 11.2L13.4 11.2L13.3 15L10.7 15Z', TAPE), S('M10.6 11.4L10.7 15L13.3 15L13.4 11.4', SH, 0.3, 0.25),
    S('M4.6 11.5L10.2 11.5M13.8 11.5L19.4 11.5', SN, 0.4, 0.8, 'wm-shine'), S('M3.5 6L1.5 8.8', SN, 0.45, 0.7, 'wm-shine'), S('M7.6 3.9L10.2 3.9', SN, 0.4, 0.7, 'wm-shine'),
    S('M6.8 19.6L6.8 17M5.9 17.9L6.8 17L7.7 17.9M9.6 19.6L9.6 17M8.7 17.9L9.6 17L10.5 17.9', SH, 0.6, 0.6),
  ])
}
