// forge/hand/soft3d/building.mjs — a blue office block in the family's gentle three-quarter view: a lit front with a grid of warm windows, a shaded side, a pale flat roof and a glass door. Roles: walls c1, windows c2, roof c3, door c4. Motion: the windows light up (wm-a).
const N = 'building'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#17335E')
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
// lights: 0 face from the upper left, 1 rounded, 2 cylinder across, 3 top to bottom
const GR = [
  ['linearGradient', { id: id(0), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.4), stop(0.42, SN, 0.02), stop(0.62, SH, 0), stop(1, SH, 0.26)]],
  ['radialGradient', { id: id(1), cx: 0.34, cy: 0.28, r: 0.85 }, [stop(0, SN, 0.55), stop(0.42, SN, 0.05), stop(0.7, SH, 0), stop(1, SH, 0.32)]],
  ['linearGradient', { id: id(2), x1: 0, y1: 0, x2: 1, y2: 0 }, [stop(0, SN, 0.12), stop(0.22, SN, 0.42), stop(0.5, SN, 0), stop(0.65, SH, 0), stop(1, SH, 0.36)]],
  ['linearGradient', { id: id(3), x1: 0, y1: 0, x2: 0.15, y2: 1 }, [stop(0, SN, 0.42), stop(0.35, SN, 0.04), stop(0.62, SH, 0), stop(1, SH, 0.3)]],
]
// keep only the lights the drawing uses
const fin = o => { const s = JSON.stringify(o); return [['defs', {}, GR.filter(g => s.includes(`#${g[1].id})`))], ...o] }
const BODY = v('c1', '#4F8FD9'), WIN = v('c2', '#FFD36B'), ROOF = v('c3', '#DCE6F2'), DOOR = v('c4', '#27436B')
const X = [5.3, 8.6, 11.9], Y = [7.6, 10.7, 13.8]
const WINS = Y.flatMap(y => X.map(x => rr(x, y, 2.1, 2, 0.35))).join('')
const SIDE = [0, 1, 2].flatMap(j => [[16.5, 0], [18.4, 1.7]].map(([x, k]) => `M${x} ${f(8.1 + 3.1 * j - k)}L${f(x + 1.2)} ${f(7.05 + 3.1 * j - k)}L${f(x + 1.2)} ${f(8.95 + 3.1 * j - k)}L${x} ${f(10 + 3.1 * j - k)}Z`)).join('')

export default function render() {
  return fin([
    ...ground(12, 21.8, 9.4),
    F(rp([[3.6, 6], [15.6, 6], [20.4, 1.9], [20.4, 17], [15.6, 21.2], [3.6, 21.2]], 0.5), BODY), F(rp([[15.6, 6], [20.4, 1.9], [20.4, 17], [15.6, 21.2]], 0.3), SH, 0.42),
    F(rp([[3.6, 6], [15.6, 6], [15.6, 21.2], [3.6, 21.2]], 0.4), u(0)),
    F(SIDE, WIN, 0.72, 'wm-a'),
    F(mv(WINS, -0.1, -0.25), SH, 0.4), F(WINS, WIN, 1, 'wm-a'), S(Y.flatMap(y => X.map(x => `M${f(x + 0.5)} ${f(y + 0.5)}L${f(x + 1.1)} ${f(y + 0.5)}`)).join(''), SN, 0.4, 0.8, 'wm-a'),
    F(rr(7.4, 16.7, 4.4, 4.5, 0.5), SN, 0.55), F(rr(7.8, 17.1, 3.6, 4.1, 0.3), DOOR), F(rr(7.8, 17.1, 3.6, 4.1, 0.3), u(0)), S('M9.6 17.3L9.6 21', SN, 0.35, 0.6),
    F(rp([[3, 6.2], [8.2, 1.6], [21, 1.6], [16, 6.2]], 0.4), ROOF), F(rp([[16, 6.2], [21, 1.6], [21, 2.8], [16, 7.4]], 0.2), ROOF), F(rp([[16, 6.2], [21, 1.6], [21, 2.8], [16, 7.4]], 0.2), SH, 0.42),
    F(rp([[3, 6.2], [16, 6.2], [16, 7.4], [3, 7.4]], 0.3), ROOF), F(rp([[3, 6.2], [16, 6.2], [16, 7.4], [3, 7.4]], 0.3), SH, 0.16), S('M3.4 6.25L15.8 6.25', SN, 0.4, 0.9, 'wm-shine'),
    S('M4.4 8.6L4.4 19.6', SN, 0.45, 0.6, 'wm-shine'),
  ])
}
