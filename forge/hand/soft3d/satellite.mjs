// forge/hand/soft3d/satellite.mjs — a satellite: a gold body, two blue solar wings with a pale grid, a silver dish and two signal waves; replaces the red and white jumble.
const N = 'satellite'
const f = n => { const r = Math.round(n * 100) / 100; return Object.is(r, -0) ? 0 : r }
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF')
const id = n => `wg-soft3d-${N}-${n}`, u = n => `url(#${id(n)})`
const stop = (o, c, op) => ['stop', { offset: o, 'stop-color': c, 'stop-opacity': op }]
const F = (d, fill, op = 1, cls = 'wm-k') => ['path', { d, fill, ...(op < 1 ? { 'fill-opacity': op } : {}), class: cls }]
const S = (d, c, w, op = 1, cls = 'wm-k', cap = 'round') => ['path', { d, fill: 'none', stroke: c, 'stroke-width': f(w), ...(op < 1 ? { 'stroke-opacity': op } : {}), 'stroke-linecap': cap, 'stroke-linejoin': 'round', class: cls }]
const ell = (x, y, rx, ry = rx) => `M${f(x - rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x + rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x - rx)} ${f(y)}Z`
// an ellipse turned by deg
const rell = (x, y, rx, ry, deg) => { const t = deg * Math.PI / 180, c = Math.cos(t) * rx, s = Math.sin(t) * rx
  return `M${f(x - c)} ${f(y - s)}A${f(rx)} ${f(ry)} ${deg} 1 0 ${f(x + c)} ${f(y + s)}A${f(rx)} ${f(ry)} ${deg} 1 0 ${f(x - c)} ${f(y - s)}Z` }
// a polygon with rounded corners (one radius, or one per corner)
const rpoly = (pts, r) => pts.map((p, i) => { const a = pts.at(i - 1), b = pts[(i + 1) % pts.length], R = Array.isArray(r) ? r[i] : r
  const la = Math.hypot(a[0] - p[0], a[1] - p[1]), lb = Math.hypot(b[0] - p[0], b[1] - p[1]), ux = (a[0] - p[0]) / la, uy = (a[1] - p[1]) / la, wx = (b[0] - p[0]) / lb, wy = (b[1] - p[1]) / lb
  const h = Math.acos(Math.max(-1, Math.min(1, ux * wx + uy * wy))) / 2, t = Math.min(R / Math.tan(h), la * 0.5, lb * 0.5), q = f(t * Math.tan(h)), cw = ux * wy - uy * wx < 0 ? 1 : 0
  return `${i ? 'L' : 'M'}${f(p[0] + ux * t)} ${f(p[1] + uy * t)}A${q} ${q} 0 0 ${cw} ${f(p[0] + wx * t)} ${f(p[1] + wy * t)}` }).join('') + 'Z'
// move an absolute path; wall() stacks moved copies into the solid's lower-right thickness
const mv = (d, dx, dy) => d.replace(/([MLCHVA])([^MLCHVAZ]*)/g, (m, c, s) => c + s.trim().split(/[\s,]+/).map(Number)
  .map((x, i) => c === 'H' ? x + dx : c === 'V' ? x + dy : c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx)).map(f).join(' '))
const wall = (d, dx, dy) => [1, 2, 3].map(i => mv(d, dx * i / 3, dy * i / 3)).join('')
const ground = (cx, cy, rx) => [[1, 0.06], [0.8, 0.08], [0.6, 0.11]].map(([k, o]) => F(ell(cx, cy, rx * k, 1.25 * k), SH, o, 'wm-shadow'))
// face light from the upper left (0), a diagonal tone (1)
const GR = n => { const s = JSON.stringify(n); return [['defs', {}, [
  ['radialGradient', { id: id(0), cx: 0.32, cy: 0.26, r: 0.9 }, [stop(0, SN, 0.55), stop(0.38, SN, 0.06), stop(0.68, SH, 0), stop(1, SH, 0.3)]],
  ['linearGradient', { id: id(1), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.34), stop(0.42, SN, 0), stop(0.62, SH, 0), stop(1, SH, 0.24)]],
].filter(g => s.includes(`#${g[1].id})`))], ...n] }
// a solid: thickness wall (colour + shade), the face, its light
const solid = (d, c, cls = 'wm-k', g = 0, dx = 0.35, dy = 0.5, sh = 0.28) => [F(wall(d, dx, dy), c, 1, cls), F(wall(d, dx, dy), SH, sh, cls), F(d, c, 1, cls), F(d, u(g), 1, cls)]
// a rounded tube along a centre line: shaded underside, body, lit upper edge
const tube = (d, c, w, cls = 'wm-k', sh = 0.32) => [S(mv(d, w * 0.14, w * 0.2), c, w, 1, cls), S(mv(d, w * 0.14, w * 0.2), SH, w, sh, cls), S(d, c, w, 1, cls), S(mv(d, -w * 0.12, -w * 0.17), SN, w * 0.3, 0.42, cls)]
const PANEL = v('c1', '#2F6BDE'), GRID = v('c2', '#A9C8FF'), DISH = v('c3', '#D5DBE5'), GOLD = v('c4', '#F2B93B')
// a point u along the wing axis (down-right) and w across it (up-right) from the body centre
const K = Math.SQRT1_2, pt = (a, b) => [13.4 + (a + b) * K, 10.4 + (a - b) * K]
const box = (a, b, w, h, r) => rpoly([[a - w / 2, b + h / 2], [a + w / 2, b + h / 2], [a + w / 2, b - h / 2], [a - w / 2, b - h / 2]].map(p => pt(...p)), r)
const seg = (a, b, c, d) => `M${pt(a, b).map(f).join(' ')}L${pt(c, d).map(f).join(' ')}`
export default function render() {
  return GR([
    ...ground(12, 22.2, 7),
    ...tube(seg(-5, 0, 5, 0), DISH, 1.2),
    ...[-7.1, 7.1].flatMap(a => [...solid(box(a, 0, 6.4, 5.6, 0.6), PANEL, 'wm-k', 1), S(seg(a - 2.6, 0, a + 2.6, 0) + seg(a - 1.05, -2.3, a - 1.05, 2.3) + seg(a + 1.05, -2.3, a + 1.05, 2.3), GRID, 0.4, 0.9)]),
    ...tube(seg(0, -2, 0, -5), DISH, 1.1),
    ...solid(box(0, 0.4, 4.6, 6.4, 1), GOLD, 'wm-k', 1),
    S(seg(-1.7, 1.6, 1.7, 1.6), SN, 0.5, 0.6),
    ...solid(rell(...pt(0, -5), 3.1, 1.35, 45), DISH, 'wm-k', 1, -0.3, 0.3),
    F(rell(...pt(0, -5.25), 2.2, 0.75, 45), SH, 0.22),
    S('M5.1 14.3A5 5 0 0 0 9.7 18.9', PANEL, 1.15, 1, 'wm-s'), S('M2.3 14.7A7.8 7.8 0 0 0 9.3 21.7', PANEL, 1.15, 0.7, 'wm-s'),
  ])
}
