// forge/hand/soft3d/mountain-snow.mjs — a tall alpine peak with a deep ragged snow cap beside a smaller snowy one, snow lying at the foot; lit left
// faces and shaded right faces like mountain.mjs. Replaces the slab with a green zigzag and a white pill.
// Roles: rock c1, snow c2. Motion: the snow caps wm-a (twinkle).
const N = 'mountain-snow'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF')
const P = (d, a, cls = 'wm-k') => ['path', { d, ...a, class: cls }]
const S = (d, stroke, w, op, cls) => P(d, { fill: 'none', stroke, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', ...(op == null ? {} : { 'stroke-opacity': op }) }, cls)
const q = (x, y) => `${f(x)} ${f(y)}`
const ell = (x, y, rx, ry = rx) => `M${q(x - rx, y)}A${f(rx)} ${f(ry)} 0 1 0 ${q(x + rx, y)}A${f(rx)} ${f(ry)} 0 1 0 ${q(x - rx, y)}Z`
// move an absolute path; wall() stacks moved copies into the solid's lower-right thickness
const mv = (d, dx, dy) => d.replace(/([MLCQSHVA])([^MLCQSHVAZ]*)/g, (m, c, s) => c + s.trim().split(/[\s,]+/).filter(Boolean).map(Number)
  .map((x, i) => c === 'H' ? x + dx : c === 'V' ? x + dy : c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx)).map(f).join(' '))
const ground = (cx, cy, rx, ry = 1.3) => [[1, 0.06], [0.8, 0.08], [0.6, 0.11]].map(([k, o]) => P(ell(cx, cy, rx * k, ry * k), { fill: SH, 'fill-opacity': o }, 'wm-shadow'))
const C1 = v('c1', '#6F88A8'), C2 = v('c2', '#E9F0F9')
// a polygon with its corners rounded by r
const poly = (pts, r) => pts.map((c, i) => { const p = pts[(i + pts.length - 1) % pts.length], n = pts[(i + 1) % pts.length]
  const to = t => { const l = Math.hypot(t[0] - c[0], t[1] - c[1]), k = Math.min(r, l / 2) / l; return q(c[0] + (t[0] - c[0]) * k, c[1] + (t[1] - c[1]) * k) }
  return `${i ? 'L' : 'M'}${to(p)}Q${q(...c)} ${to(n)}` }).join('') + 'Z'
// a peak: apex (x, y), foot half widths l and r, base line b; the snow line hangs at height s below the apex
const peak = (x, y, l, r, b, s) => { const h = b - y, L = t => [x - l * t / h, y + t], R = t => [x + r * t / h, y + t], m = x + 0.5
  const zig = [[x - l * s / h * 0.45, y + s * 0.86], [x - l * s / h * 0.12, y + s * 1.18], [m + 0.1, y + s * 0.92]], zag = [[x + r * s / h * 0.42, y + s * 1.14], [x + r * s / h * 0.66, y + s * 0.86]]
  return [P(mv(poly([[x, y], [x + r, b], [x - l, b]], 1.1), 0.35, 0.3), { fill: SH, 'fill-opacity': 0.35 }), P(poly([[x, y], [x + r, b], [x - l, b]], 1.1), { fill: C1 }),
    P(`M${q(...L(0.9))}L${q(x, y + 0.55)}L${q(m, b)}L${q(x - l + 0.6, b)}Z`, { fill: SN, 'fill-opacity': 0.2 }), P(`M${q(x, y + 0.55)}L${q(...R(1))}L${q(...R(h - 1))}L${q(x + r - 1, b)}H${f(m)}Z`, { fill: SH, 'fill-opacity': 0.22 }),
    P(poly([[x, y], R(s), ...zag.slice().reverse(), ...zig.slice().reverse(), L(s)], 0.5), { fill: C2 }, 'wm-a'),
    P(`M${q(x + 0.05, y + 0.6)}L${q(...R(1.1))}L${q(...R(s - 0.3))}L${q(zag[1][0], zag[1][1])}L${q(zag[0][0], zag[0][1] - 0.25)}L${q(...zig[2])}Z`, { fill: C1, 'fill-opacity': 0.3 }, 'wm-a')] }
export default function render() {
  return [...ground(12, 21, 10, 1.4),
    ...peak(17.2, 8.2, 6, 5, 20, 5), ...peak(9.4, 2.2, 7.4, 8, 20, 8.2),
    P('M2 19.6C3.4 17.6 5.2 18 6.6 18.6C8.2 17.4 10.2 17.4 11.8 18.5C13.6 17.6 15.4 17.8 16.8 18.7C18.6 17.8 21 18 22.1 19.8C22.4 20.5 22 21 21.3 21H2.8C2 21 1.7 20.4 2 19.6Z', { fill: C2 }),
    P('M1.9 19.9C6 20.5 18 20.5 22.15 19.9C22.3 20.5 22 21 21.3 21H2.8C2 21 1.7 20.5 1.9 19.9Z', { fill: C1, 'fill-opacity': 0.4 }),
    S('M8.7 5.6L7.1 9.2', SN, 0.6, 0.95, 'wm-shine'), S('M5.4 13.4L4.4 15.7', SN, 0.6, 0.5, 'wm-shine')]
}
