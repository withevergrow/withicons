// forge/hand/soft3d/chart-treemap.mjs: a treemap as five chunky rounded pillow tiles of different sizes and colours, with even gaps so every block reads.
const N = 'chart-treemap'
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
const C1 = v('c1', '#3D7BE8'), C2 = v('c2', '#F5A524'), C3 = v('c3', '#2EB88A'), C4 = v('c4', '#9B6CF0'), AC = v('accent', '#EF4B43')
export default function render() {
  return [['defs', {}, GR()], ...ground(12, 21.6, 9.4),
    ...solid(rr(2.6, 2.6, 10, 11.2, 2.6), C1),
    ...solid(rr(14, 2.6, 7.4, 8.2, 2.2), C2),
    ...solid(rr(14, 12.2, 7.4, 8.4, 2.2), C3),
    ...solid(rr(2.6, 15.2, 4.6, 5.4, 1.8), C4),
    ...solid(rr(8.6, 15.2, 4, 5.4, 1.6), AC, 'wm-a'),
    S('M4.6 4.4H9.2', SN, 0.7, 0.6, 'wm-shine'), S('M15.8 4.4H18.6', SN, 0.6, 0.6, 'wm-shine')]
}
