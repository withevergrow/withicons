// forge/hand/soft3d/chart-waterfall.mjs: a waterfall chart as four big rounded bars: a starting total, a green rise, a red fall and the closing total, on a soft base.
const N = 'chart-waterfall'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF'), INK = v('ink', '#2B2F3A')
const id = n => `wg-soft3d-${N}-${n}`, u = n => `url(#${id(n)})`
const stop = (o, c, op) => ['stop', op == null ? { offset: o, 'stop-color': c } : { offset: o, 'stop-color': c, 'stop-opacity': op }]
const P = (d, a, cls = 'wm-k') => ['path', { d, ...a, class: cls }]
const S = (d, stroke, w, op = 1, cls = 'wm-k', cap = 'round') => P(d, { fill: 'none', stroke, 'stroke-width': w, ...(op < 1 ? { 'stroke-opacity': op } : {}), 'stroke-linecap': cap, 'stroke-linejoin': 'round' }, cls)
const ell = (x, y, rx, ry = rx, rot = 0) => { const c = Math.cos(rot * Math.PI / 180), s = Math.sin(rot * Math.PI / 180)
  return `M${f(x - rx * c)} ${f(y - rx * s)}A${f(rx)} ${f(ry)} ${rot} 1 0 ${f(x + rx * c)} ${f(y + rx * s)}A${f(rx)} ${f(ry)} ${rot} 1 0 ${f(x - rx * c)} ${f(y - rx * s)}Z` }
const rr = (x, y, w, h, r) => `M${f(x + r)} ${f(y)}H${f(x + w - r)}A${r} ${r} 0 0 1 ${f(x + w)} ${f(y + r)}V${f(y + h - r)}A${r} ${r} 0 0 1 ${f(x + w - r)} ${f(y + h)}H${f(x + r)}A${r} ${r} 0 0 1 ${f(x)} ${f(y + h - r)}V${f(y + r)}A${r} ${r} 0 0 1 ${f(x + r)} ${f(y)}Z`
// move an absolute path (for the rounded wall under each solid)
const mv = (d, dx, dy) => d.replace(/([MLCQSHVA])([^MLCQSHVAZ]*)/g, (m, c, s) => c + s.trim().split(/[\s,]+/).filter(Boolean).map(Number)
  .map((x, i) => c === 'H' ? x + dx : c === 'V' ? x + dy : c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx)).map(f).join(' '))
const wall = (d, dx = 0.35, dy = 0.65, n = 3) => Array.from({ length: n }, (_, i) => mv(d, dx * (i + 1) / n, dy * (i + 1) / n)).join('')
const ground = (cx, cy, rx) => [[1, 0.06], [0.8, 0.08], [0.6, 0.11]].map(([k, o]) => P(ell(cx, cy, f(rx * k), f(1.25 * k)), { fill: SH, 'fill-opacity': o }, 'wm-shadow'))
// pillow light from the upper left (0), a soft diagonal tone (1), a cylinder band across a 45-degree axis (2)
const GR = () => [
  ['radialGradient', { id: id(0), cx: 0.32, cy: 0.25, r: 0.95 }, [stop(0, SN, 0.55), stop(0.38, SN, 0.07), stop(0.68, SH, 0), stop(1, SH, 0.3)]],
  ['linearGradient', { id: id(1), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.34), stop(0.42, SN, 0), stop(0.62, SH, 0), stop(1, SH, 0.24)]],
  ['linearGradient', { id: id(2), x1: 0.2, y1: 0.2, x2: 0.8, y2: 0.8 }, [stop(0, SH, 0.1), stop(0.3, SN, 0.5), stop(0.5, SN, 0.06), stop(0.85, SH, 0.18), stop(1, SH, 0.32)]],
]
// a pillowy solid: rounded wall below, the face, its light, a faint rim
const solid = (d, c, cls = 'wm-k', g = 0, rim = 0.16, dx = 0.35, dy = 0.65) => [P(wall(d, dx, dy), { fill: c }, cls), P(wall(d, dx, dy), { fill: SH, 'fill-opacity': 0.3 }, cls), P(d, { fill: c }, cls), P(d, { fill: u(g) }, cls),
  ...(rim ? [P(d, { fill: 'none', stroke: INK, 'stroke-width': 0.35, 'stroke-opacity': rim, 'stroke-linejoin': 'round' }, cls)] : [])]
// a puffy tube along a centre line: wall, body, light
const tube = (d, c, w, cls = 'wm-k', g = 0) => [S(mv(d, 0.3, 0.6), c, w, 1, cls), S(mv(d, 0.3, 0.6), SH, w, 0.3, cls), S(d, c, w, 1, cls), S(d, u(g), w, 1, cls)]
const UP = v('c1', '#2EB86A'), BASE = v('c2', '#C9D0E0'), DOWN = v('c3', '#EF4B43'), TOT = v('c4', '#3D7BE8')
const bar = (x, y0, y1, c, cls = 'wm-k') => [...solid(rr(x, y0, 4, y1 - y0, 1.5), c, cls), S(`M${f(x + 1.2)} ${f(y0 + 1.6)}V${f(Math.min(y1 - 1.6, y0 + 4))}`, SN, 0.6, 0.6, 'wm-shine')]
export default function render() {
  return [['defs', {}, GR()], ...ground(12, 21.6, 9.6),
    ...solid(rr(1.8, 18.8, 20.4, 1.8, 0.9), BASE, 'wm-k', 0, 0.2),
    S('M6.6 13H7.4M11.4 4H12.2M16.2 10H17', SH, 0.5, 0.35, 'wm-deco'),
    ...bar(2.6, 13, 19.4, TOT),
    ...bar(7.4, 4, 13, UP),
    ...bar(12.2, 4, 10, DOWN),
    ...bar(17, 10, 19.4, TOT)]
}
