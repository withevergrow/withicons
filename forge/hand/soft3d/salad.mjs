// forge/hand/soft3d/salad.mjs — a cream bowl heaped with frilly lettuce, two tomato halves and a cucumber slice, front view.
// Replaces the bowl of loose green outlines. Roles: bowl c1, dark leaf c2, tomato c3, light leaf c4. Motion: greens wm-a.
const N = 'salad'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF')
const id = n => `wg-soft3d-${N}-${n}`, u = n => `url(#${id(n)})`
const stop = (o, c, op) => ['stop', op == null ? { offset: o, 'stop-color': c } : { offset: o, 'stop-color': c, 'stop-opacity': op }]
const P = (d, a, cls = 'wm-k') => ['path', { d, ...a, class: cls }]
const S = (d, stroke, w, op, cls) => P(d, { fill: 'none', stroke, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', ...(op == null ? {} : { 'stroke-opacity': op }) }, cls)
const q = (x, y) => `${f(x)} ${f(y)}`
const ell = (x, y, rx, ry = rx) => `M${q(x - rx, y)}A${f(rx)} ${f(ry)} 0 1 0 ${q(x + rx, y)}A${f(rx)} ${f(ry)} 0 1 0 ${q(x - rx, y)}Z`
const rr = (x, y, w, h, r) => `M${q(x + r, y)}H${f(x + w - r)}A${r} ${r} 0 0 1 ${q(x + w, y + r)}V${f(y + h - r)}A${r} ${r} 0 0 1 ${q(x + w - r, y + h)}H${f(x + r)}A${r} ${r} 0 0 1 ${q(x, y + h - r)}V${f(y + r)}A${r} ${r} 0 0 1 ${q(x + r, y)}Z`
// move an absolute path; wall() stacks moved copies into the solid's lower-right thickness
const mv = (d, dx, dy) => d.replace(/([MLCQSHVA])([^MLCQSHVAZ]*)/g, (m, c, s) => c + s.trim().split(/[\s,]+/).filter(Boolean).map(Number)
  .map((x, i) => c === 'H' ? x + dx : c === 'V' ? x + dy : c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx)).map(f).join(' '))
const wall = (d, dx = 0.45, dy = 0.55, n = 3) => Array.from({ length: n }, (_, i) => mv(d, dx * (i + 1) / n, dy * (i + 1) / n)).join('')
const ground = (cx, cy, rx, ry = 1.3) => [[1, 0.06], [0.8, 0.08], [0.6, 0.11]].map(([k, o]) => P(ell(cx, cy, rx * k, ry * k), { fill: SH, 'fill-opacity': o }, 'wm-shadow'))
// 0 pillow light from the upper left, 1 diagonal tone, 2 glossy sphere
const GR = (...k) => [
  ['radialGradient', { id: id(0), cx: 0.32, cy: 0.26, r: 0.9 }, [stop(0, SN, 0.5), stop(0.38, SN, 0.06), stop(0.68, SH, 0), stop(1, SH, 0.28)]],
  ['linearGradient', { id: id(1), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.34), stop(0.42, SN, 0), stop(0.62, SH, 0), stop(1, SH, 0.24)]],
  ['radialGradient', { id: id(2), cx: 0.34, cy: 0.28, r: 0.85 }, [stop(0, SN, 0.62), stop(0.35, SN, 0.08), stop(0.64, SH, 0), stop(1, SH, 0.36)]],
].filter((_, i) => k.includes(i))
// a solid: thickness wall (colour + shade), the face, its light
const solid = (d, c, cls = 'wm-k', g = 0, dx, dy, sh = 0.28) => [P(wall(d, dx, dy), { fill: c }, cls), P(wall(d, dx, dy), { fill: SH, 'fill-opacity': sh }, cls), P(d, { fill: c }, cls), P(d, { fill: u(g) }, cls)]
const C1 = v('c1', '#F6EFE2'), C2 = v('c2', '#3F9142'), C3 = v('c3', '#E5432F'), C4 = v('c4', '#A5D05A'), TI = v('tint', '#F2F8DC')
// a frilly lettuce leaf: a scalloped fan around (x, y)
const frill = (x, y, r, a0, a1, n) => { const p = i => { const a = (a0 + (a1 - a0) * i / n) * Math.PI / 180; return [x + r * Math.cos(a), y + r * Math.sin(a)] }
  let d = `M${q(x, y)}L${q(...p(0))}`
  for (let i = 1; i <= n; i++) { const e = p(i), k = r * Math.abs(a1 - a0) * Math.PI / 180 / n * 0.56; d += `A${f(k)} ${f(k)} 0 0 1 ${q(...e)}` }
  return d + 'Z' }
const lettuce = (x, y, r, a0, a1, n, c, veins) => [...solid(frill(x, y, r, a0, a1, n), c, 'wm-a', 1, 0.3, 0.35),
  S(veins.map(a => `M${q(x + r * 0.35 * Math.cos(a * Math.PI / 180), y + r * 0.35 * Math.sin(a * Math.PI / 180))}L${q(x + r * 0.82 * Math.cos(a * Math.PI / 180), y + r * 0.82 * Math.sin(a * Math.PI / 180))}`).join(''), SN, 0.5, 0.5, 'wm-a')]
export default function render() {
  const BOWL = 'M2.8 12.2H21.2C21.2 16.4 18.8 19.4 15.6 20.4V21Q15.6 21.6 15 21.6H9Q8.4 21.6 8.4 21V20.4C5.2 19.4 2.8 16.4 2.8 12.2Z'
  return [['defs', {}, GR(0, 1, 2)], ...ground(12.3, 21.8, 8, 1.1),
    ...lettuce(12, 11.5, 8.2, -128, -52, 6, C2, [-112, -90, -68]),
    ...lettuce(7, 12.4, 6.6, -168, -58, 6, C4, [-142, -112, -84]),
    ...lettuce(17.2, 12.4, 6.2, -122, -12, 6, C4, [-96, -68, -38]),
    // cucumber slice
    ...solid(ell(12.6, 9, 2.9), C2, 'wm-a', 0, 0.35, 0.45), P(ell(12.6, 9, 2.35), { fill: TI }, 'wm-a'), P(ell(12.6, 9, 1.5), { fill: C4, 'fill-opacity': 0.55 }, 'wm-a'),
    P([0, 72, 144, 216, 288].map(a => ell(12.6 + 1.05 * Math.sin(a * Math.PI / 180), 9 - 1.05 * Math.cos(a * Math.PI / 180), 0.24, 0.3)).join(''), { fill: C2, 'fill-opacity': 0.7 }, 'wm-a'),
    // tomatoes
    ...solid(ell(8.1, 10.6, 2.6), C3, 'wm-a', 2, 0.3, 0.4), S('M6.5 10A1.8 1.8 0 0 1 7.6 8.9', SN, 0.6, 0.85, 'wm-shine'),
    ...solid(ell(16.9, 10.8, 2.3), C3, 'wm-a', 2, 0.3, 0.4), S('M15.5 10.3A1.6 1.6 0 0 1 16.5 9.3', SN, 0.55, 0.85, 'wm-shine'),
    // bowl and its rolled rim
    P(BOWL, { fill: C1 }), P(BOWL, { fill: u(0) }), S('M9 20.6C11 21 13 21 15 20.6', SH, 0.6, 0.2),
    ...solid(rr(2, 11.6, 20, 1.9, 0.95), C1, 'wm-k', 1, 0.1, 0.4, 0.2), S('M3 12.2H17', SN, 0.5, 0.95, 'wm-shine'),
    S('M4.5 15.2C5 16.8 6 18 7.4 18.9', SN, 0.8, 0.9, 'wm-shine')]
}
