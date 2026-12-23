// forge/hand/soft3d/package-check.mjs — the family's cardboard box in a gentle three-quarter view: lit front, bright top, shaded side, a strip of packing tape and two this-way-up arrows, with a raised green check disc. Roles: card c1, tape c4, disc c2. Motion: disc wm-s.
const N = 'package-check'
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
const BOX = v('c1', '#D9A066'), TAPE = v('c4', '#F6E3BF')
const FR = rp([[2.2, 7.4], [17, 7.4], [17, 21], [2.2, 21]], 0.5), TOP = rp([[2.2, 7.4], [6.4, 3.2], [21.4, 3.2], [17, 7.4]], 0.4), SIDE = rp([[17, 7.4], [21.4, 3.2], [21.4, 16.6], [17, 21]], 0.4)
const COL = v('c2', '#2EB56B')

export default function render() {
  return fin([
    ...ground(12, 21.7, 10),
    F(rp([[2.2, 7.4], [6.4, 3.2], [21.4, 3.2], [21.4, 16.6], [17, 21], [2.2, 21]], 0.7), BOX),
    F(SIDE, BOX), F(SIDE, SH, 0.36), F(TOP, BOX), F(TOP, SN, 0.34), F(FR, BOX), F(FR, u(0)),
    F('M8.2 7.4L12.5 3.2L15.3 3.2L11 7.4L11 12.2L8.2 12.2Z', TAPE), F('M8.2 7.4L11 7.4L11 12.2L8.2 12.2Z', SH, 0.1),
    S('M8.2 7.4L8.2 12.2L11 12.2L11 7.4', SH, 0.3, 0.3),
    S('M2.6 7.4L17 7.4L21.1 3.5M17 7.4L17 20.6', SH, 0.35, 0.3), S('M3 7.75L8 7.75M11.3 7.75L16.4 7.75', SN, 0.4, 0.7, 'wm-shine'), S('M2.95 8.8L2.95 19.6', SN, 0.5, 0.6, 'wm-shine'),
    S('M5 18.4L5 15.4M4.1 16.3L5 15.4L5.9 16.3M8 18.4L8 15.4M7.1 16.3L8 15.4L8.9 16.3', SH, 0.6, 0.6),
    ...badge('M-1.9 0.1L-0.5 1.5L1.9 -1.4', COL),
  ])
}
