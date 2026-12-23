// forge/hand/soft3d/container.mjs — a blue shipping container in the family's gentle three-quarter view: a ribbed long side, a bright flat roof and shaded end doors with two steel lock bars. Roles: steel c1, lock bars c4. Motion: the ribs pulse (wm-a).
const N = 'container'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#14264F')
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
const BODY = v('c1', '#3B7DDD'), ROD = v('c4', '#DDE4EE')
const RIBS = [3.7, 6.1, 8.5, 10.9, 13.3, 15.7]

export default function render() {
  return fin([
    ...ground(12, 21.4, 10.4),
    F(rp([[1.4, 9], [5.6, 5], [22.6, 5], [22.6, 16.2], [18, 20.6], [1.4, 20.6]], 0.7), BODY),
    F(rp([[18, 9], [22.6, 5], [22.6, 16.2], [18, 20.6]], 0.4), SH, 0.4), F(rp([[1.4, 9], [5.6, 5], [22.6, 5], [18, 9]], 0.4), SN, 0.34),
    F(rp([[1.4, 9], [18, 9], [18, 20.6], [1.4, 20.6]], 0.5), u(0)),
    F(rr(2.6, 10.9, 14.2, 7.8, 0.4), SH, 0.3),
    ...RIBS.map(x => F(rr(x - 0.8, 10.9, 1.6, 7.8, 0.4), BODY, 1, 'wm-a')), S(RIBS.map(x => `M${f(x - 0.35)} 11.6L${f(x - 0.35)} 18`).join(''), SN, 0.4, 0.55, 'wm-a'),
    S('M20.3 7.4L20.3 18', SH, 0.35, 0.6), S('M19.25 9.4L19.25 18.2M21.4 7.5L21.4 16.2', ROD, 0.55), S('M19.25 14L20 13.3M20.7 12.7L21.4 12', ROD, 0.7),
    S('M1.8 9L18 9L22.2 5.3M18 9L18 20.2', SH, 0.35, 0.35), S('M2.2 9.5L17.2 9.5', SN, 0.45, 0.8, 'wm-shine'), S('M6.6 5.5L20.6 5.5', SN, 0.35, 0.6, 'wm-shine'), S('M2.2 19.9L17.2 19.9', SH, 0.45, 0.3),
  ])
}
