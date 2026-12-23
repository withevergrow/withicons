// forge/hand/soft3d/settings.mjs — a clean steel gear: eight even teeth with rounded corners, a raised rim, a sunken web and a round hub with an open
// bore. Replaces the faceted cog with a blue ring. Roles: steel c1, light c2, dark steel c3. Motion: spins about its centre.
const N = 'settings'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF')
const id = n => `wg-soft3d-${N}-${n}`, u = n => `url(#${id(n)})`
const stop = (o, c, op) => ['stop', op == null ? { offset: o, 'stop-color': c } : { offset: o, 'stop-color': c, 'stop-opacity': op }]
const P = (d, a, cls = 'wm-k') => ['path', { d, ...a, class: cls }]
const S = (d, stroke, w, op, cls) => P(d, { fill: 'none', stroke, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', ...(op == null ? {} : { 'stroke-opacity': op }) }, cls)
const q = (x, y) => `${f(x)} ${f(y)}`
const ell = (x, y, rx, ry = rx) => `M${q(x - rx, y)}A${f(rx)} ${f(ry)} 0 1 0 ${q(x + rx, y)}A${f(rx)} ${f(ry)} 0 1 0 ${q(x - rx, y)}Z`
// move an absolute path; wall() stacks moved copies into the solid's lower-right thickness
const mv = (d, dx, dy) => d.replace(/([MLCQSHVA])([^MLCQSHVAZ]*)/g, (m, c, s) => c + s.trim().split(/[\s,]+/).filter(Boolean).map(Number)
  .map((x, i) => c === 'H' ? x + dx : c === 'V' ? x + dy : c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx)).map(f).join(' '))
const wall = (d, dx = 0.45, dy = 0.55, n = 3) => Array.from({ length: n }, (_, i) => mv(d, dx * (i + 1) / n, dy * (i + 1) / n)).join('')
// a polygon with its corners rounded by r
const poly = (pts, r) => pts.map((c, i) => { const p = pts[(i + pts.length - 1) % pts.length], n = pts[(i + 1) % pts.length]
  const to = t => { const l = Math.hypot(t[0] - c[0], t[1] - c[1]), k = Math.min(r, l / 2) / l; return q(c[0] + (t[0] - c[0]) * k, c[1] + (t[1] - c[1]) * k) }
  return `${i ? 'L' : 'M'}${to(p)}Q${q(...c)} ${to(n)}` }).join('') + 'Z'
const ground = (cx, cy, rx, ry = 1.3) => [[1, 0.06], [0.8, 0.08], [0.6, 0.11]].map(([k, o]) => P(ell(cx, cy, rx * k, ry * k), { fill: SH, 'fill-opacity': o }, 'wm-shadow'))
const C1 = v('c1', '#A3B0C0'), C2 = v('c2', '#F1F5F9'), C3 = v('c3', '#56657A')
const CX = 12, CY = 11.6
export default function render() {
  const at = (deg, r) => [CX + r * Math.cos(deg * Math.PI / 180), CY + r * Math.sin(deg * Math.PI / 180)]
  const pts = Array.from({ length: 8 }, (_, i) => i * 45 - 90).flatMap(a => [at(a - 13.5, 7.5), at(a - 8.6, 10), at(a + 8.6, 10), at(a + 13.5, 7.5)])
  // a hole wound against the outline
  const hole = r => `M${q(CX - r, CY)}A${r} ${r} 0 0 0 ${q(CX, CY + r)}A${r} ${r} 0 0 0 ${q(CX + r, CY)}A${r} ${r} 0 0 0 ${q(CX, CY - r)}A${r} ${r} 0 0 0 ${q(CX - r, CY)}Z`
  const disc = r => `M${q(CX - r, CY)}A${r} ${r} 0 0 1 ${q(CX + r, CY)}A${r} ${r} 0 0 1 ${q(CX - r, CY)}Z`
  const GEAR = poly(pts, 0.75) + hole(2.1), HUB = disc(3.9) + hole(2.1)
  return [['defs', {}, [['linearGradient', { id: id(3), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, C2, 0.95), stop(0.5, C2, 0.1), stop(1, C3, 0.45)]], ['linearGradient', { id: id(4), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, C3, 0.5), stop(1, C3, 0.12)]]]],
    ...ground(12.2, 22.1, 7.8, 1.1),
    P(wall(GEAR, 0.45, 0.6), { fill: C3 }), P(GEAR, { fill: C1 }), P(GEAR, { fill: u(3) }),
    P(disc(5.9) + hole(3.9), { fill: u(4) }), S('M16.2 15.8A5.9 5.9 0 0 1 10 17.15', C2, 0.4, 0.8, 'wm-shine'),
    P(HUB, { fill: C1 }), P(HUB, { fill: u(3) }), S('M8.8 11.4A3.2 3.2 0 0 1 11.4 8.5', SN, 0.6, 0.95, 'wm-shine'),
    S('M5.6 9.4A6.8 6.8 0 0 1 9.4 5.4', SN, 0.6, 0.95, 'wm-shine')]
}
