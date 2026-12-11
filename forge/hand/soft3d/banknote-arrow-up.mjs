// forge/hand/soft3d/banknote-arrow-up.mjs: a puffy banknote (border, ring and dots) with a small glossy coloured up-arrow button just outside its lower-right corner, rising away from it.
const N = 'banknote-arrow-up'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF'), INK = v('ink', '#2B2F3A')
const id = n => `wg-soft3d-${N}-${n}`, u = n => `url(#${id(n)})`
const stop = (o, c, op) => ['stop', op == null ? { offset: o, 'stop-color': c } : { offset: o, 'stop-color': c, 'stop-opacity': op }]
const P = (d, a, cls = 'wm-k') => ['path', { d, ...a, class: cls }]
const S = (d, stroke, w, op = 1, cls = 'wm-k', cap = 'round') => P(d, { fill: 'none', stroke, 'stroke-width': w, ...(op < 1 ? { 'stroke-opacity': op } : {}), 'stroke-linecap': cap, 'stroke-linejoin': 'round' }, cls)
const ell = (x, y, rx, ry = rx) => `M${f(x - rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x + rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x - rx)} ${f(y)}Z`
const rr = (x, y, w, h, r) => `M${f(x + r)} ${f(y)}H${f(x + w - r)}A${r} ${r} 0 0 1 ${f(x + w)} ${f(y + r)}V${f(y + h - r)}A${r} ${r} 0 0 1 ${f(x + w - r)} ${f(y + h)}H${f(x + r)}A${r} ${r} 0 0 1 ${f(x)} ${f(y + h - r)}V${f(y + r)}A${r} ${r} 0 0 1 ${f(x + r)} ${f(y)}Z`
// move an absolute path (for the rounded wall under each solid)
const mv = (d, dx, dy) => d.replace(/([MLCQSHVA])([^MLCQSHVAZ]*)/g, (m, c, s) => c + s.trim().split(/[\s,]+/).filter(Boolean).map(Number)
  .map((x, i) => c === 'H' ? x + dx : c === 'V' ? x + dy : c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx)).map(f).join(' '))
const wall = (d, dx = 0.35, dy = 0.65, n = 3) => Array.from({ length: n }, (_, i) => mv(d, dx * (i + 1) / n, dy * (i + 1) / n)).join('')
const ground = (cx, cy, rx) => [[1, 0.06], [0.8, 0.08], [0.6, 0.11]].map(([k, o]) => P(ell(cx, cy, f(rx * k), f(1.25 * k)), { fill: SH, 'fill-opacity': o }, 'wm-shadow'))
// pillow light from the upper left (0) and a soft diagonal tone (1)
const GR = () => [
  ['radialGradient', { id: id(0), cx: 0.32, cy: 0.25, r: 0.95 }, [stop(0, SN, 0.55), stop(0.38, SN, 0.07), stop(0.68, SH, 0), stop(1, SH, 0.3)]],
  ['linearGradient', { id: id(1), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.34), stop(0.42, SN, 0), stop(0.62, SH, 0), stop(1, SH, 0.24)]],
]
// a pillowy solid: rounded wall below, the face, its light, a faint rim
const solid = (d, c, cls = 'wm-k', g = 0, rim = 0.14) => [P(wall(d), { fill: c }, cls), P(wall(d), { fill: SH, 'fill-opacity': 0.3 }, cls), P(d, { fill: c }, cls), P(d, { fill: u(g) }, cls),
  ...(rim ? [P(d, { fill: 'none', stroke: INK, 'stroke-width': 0.35, 'stroke-opacity': rim, 'stroke-linejoin': 'round' }, cls)] : [])]
// a puffy tube along a centre line: wall, body, light
const tube = (d, c, w, cls = 'wm-k') => [S(mv(d, 0.3, 0.6), c, w, 1, cls), S(mv(d, 0.3, 0.6), SH, w, 0.3, cls), S(d, c, w, 1, cls), S(d, u(0), w, 1, cls)]
const C1 = v('c1', '#4FB463'), C2 = v('c2', '#7FD8C0'), C3 = v('c3', '#2F8F5B'), UP = v('accent', '#F5A524')
// the "up" button: glossy accent disc with a white ring and a white arrow, in front with a soft contact shadow
const upBadge = (cx, cy, r = 3.2) => [
  P(ell(cx + 0.45, cy + 0.85, r + 0.3), { fill: SH, 'fill-opacity': 0.14 }, 'wm-s'),
  P(ell(cx + 0.25, cy + 0.5, r + 0.1), { fill: SH, 'fill-opacity': 0.16 }, 'wm-s'),
  P(ell(cx, cy, r + 0.55), { fill: SN, 'fill-opacity': 0.92 }, 'wm-s'),
  ...solid(ell(cx, cy, r), UP, 'wm-s', 0, 0),
  S(`M${f(cx + 0.15)} ${f(cy + 1.9)}V${f(cy - 1.3)}M${f(cx - 1.35)} ${f(cy + 0.15)}L${f(cx + 0.15)} ${f(cy - 1.35)}L${f(cx + 1.65)} ${f(cy + 0.15)}`, SH, 1.25, 0.25, 'wm-s'),
  S(`M${f(cx)} ${f(cy + 1.7)}V${f(cy - 1.5)}M${f(cx - 1.5)} ${f(cy)}L${f(cx)} ${f(cy - 1.5)}L${f(cx + 1.5)} ${f(cy)}`, SN, 1.2, 1, 'wm-s'),
  S(`M${f(cx - r * 0.62)} ${f(cy - r * 0.2)}A${f(r * 0.68)} ${f(r * 0.68)} 0 0 1 ${f(cx - r * 0.15)} ${f(cy - r * 0.66)}`, SN, 0.45, 0.55, 'wm-shine'),
]
const cx = 10.6, cy = 10.3
export default function render() {
  return [['defs', {}, GR()], ...ground(10.8, 19, 8.8),
    ...solid(rr(1.4, 4.6, 18.4, 11.4, 2.2), C1),
    P(rr(3, 6.2, 15.2, 8.2, 1.2), { fill: 'none', stroke: C3, 'stroke-opacity': 0.55, 'stroke-width': 0.45 }),
    S('M3.4 5.45H12', SN, 0.55, 0.7, 'wm-shine'),
    S(ell(cx + 0.2, cy + 0.35, 2.5), SH, 1.5, 0.3, 'wm-a'),
    S(ell(cx, cy, 2.5), C2, 1.5, 1, 'wm-a'), S(ell(cx, cy, 2.5), u(0), 1.5, 1, 'wm-a'),
    ...solid(ell(5.5, cy, 0.8), C2, 'wm-a', 0, 0), ...solid(ell(15.7, cy, 0.8), C2, 'wm-a', 0, 0),
    ...upBadge(19.2, 18.4)]
}
