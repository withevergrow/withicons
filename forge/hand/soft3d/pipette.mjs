// forge/hand/soft3d/pipette.mjs — an eyedropper on the diagonal: a coral rubber bulb, a slate collar and a glass tube holding a coral sample; replaces the all-blue pen.
const N = 'pipette'
const f = n => { const r = Math.round(n * 100) / 100; return Object.is(r, -0) ? 0 : r }
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF')
const id = n => `wg-soft3d-${N}-${n}`, u = n => `url(#${id(n)})`
const stop = (o, c, op) => ['stop', { offset: o, 'stop-color': c, 'stop-opacity': op }]
const F = (d, fill, op = 1, cls = 'wm-k') => ['path', { d, fill, ...(op < 1 ? { 'fill-opacity': op } : {}), class: cls }]
const S = (d, c, w, op = 1, cls = 'wm-k', cap = 'round') => ['path', { d, fill: 'none', stroke: c, 'stroke-width': f(w), ...(op < 1 ? { 'stroke-opacity': op } : {}), 'stroke-linecap': cap, 'stroke-linejoin': 'round', class: cls }]
const ell = (x, y, rx, ry = rx) => `M${f(x - rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x + rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x - rx)} ${f(y)}Z`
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
const shine = (d, w = 0.6, op = 0.65) => S(d, SN, w, op, 'wm-shine')
const GLASS = v('c1', '#DCEBF7'), COLLAR = v('c2', '#56617A'), RUB = v('c3', '#F0564A'), EDGE = v('c4', '#7FA3C2')
// a point u up the axis from the tip and w across it
const K = Math.SQRT1_2, pt = (a, b) => [3.1 + (a + b) * K, 20.9 + (b - a) * K]
const poly = (p, r) => rpoly(p.map(q => pt(...q)), r)
const TUBE = poly([[0, -0.75], [4.2, -2.1], [15, -2.1], [15, 2.1], [4.2, 2.1], [0, 0.75]], [0.6, 1.4, 0.2, 0.2, 1.4, 0.6])
const SAMPLE = poly([[0.4, -0.5], [4.3, -1.75], [9, -1.75], [9, 1.75], [4.3, 1.75], [0.4, 0.5]], [0.4, 1.2, 0.3, 0.3, 1.2, 0.4])
export default function render() {
  return GR([
    ...ground(9.6, 22, 7),
    ...solid(poly([[15.5, -2.3], [24.6, -2.9], [24.6, 2.9], [15.5, 2.3]], [0.4, 2.8, 2.8, 0.4]), RUB),
    F(TUBE, GLASS), F(TUBE, u(1)),
    F(SAMPLE, RUB), F(SAMPLE, u(0)),
    S(TUBE, EDGE, 0.8),
    ...solid(poly([[14, -4], [16.6, -4], [16.6, 4], [14, 4]], 1.2), COLLAR, 'wm-k', 1),
    shine('M11.1 11.4L6.8 15.7', 0.6, 0.85),
    shine('M15.9 6.2L17.6 4.5', 0.8, 0.7),
  ])
}
