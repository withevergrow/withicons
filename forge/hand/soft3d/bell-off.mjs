// forge/hand/soft3d/bell-off.mjs: a whole puffy golden bell with knob and clapper, muted by a small glossy red 'off' button at the lower right instead of a slash.
const N = 'bell-off'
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
// the "off" badge: a glossy red button with a white bar, sitting in front of the whole object with a soft contact shadow
const RED = v('accent', '#E8392E')
const badge = (cx, cy, r = 3.3) => [
  P(ell(cx + 0.45, cy + 0.85, r + 0.3), { fill: SH, 'fill-opacity': 0.14 }, 'wm-s'),
  P(ell(cx + 0.25, cy + 0.5, r + 0.1), { fill: SH, 'fill-opacity': 0.16 }, 'wm-s'),
  P(ell(cx, cy, r + 0.55), { fill: SN, 'fill-opacity': 0.92 }, 'wm-s'),
  ...solid(ell(cx, cy, r), RED, 'wm-s', 0, 0),
  S(`M${f(cx - r * 0.5)} ${f(cy + r * 0.5)}L${f(cx + r * 0.5)} ${f(cy - r * 0.5)}`, SH, 1.35, 0.25, 'wm-s'),
  S(`M${f(cx - r * 0.52)} ${f(cy + r * 0.42)}L${f(cx + r * 0.48)} ${f(cy - r * 0.58)}`, SN, 1.3, 1, 'wm-s'),
  S(`M${f(cx - r * 0.62)} ${f(cy - r * 0.2)}A${f(r * 0.68)} ${f(r * 0.68)} 0 0 1 ${f(cx - r * 0.15)} ${f(cy - r * 0.66)}`, SN, 0.45, 0.55, 'wm-shine'),
]
const C = v('c1', '#F5A524'), CL = v('c3', '#D9822B')
const BELL = 'M11 3.6C7.7 3.6 5.9 6.2 5.9 9.5V12.3C5.9 13.6 5.2 14.5 4.2 15.3C3.5 15.9 3.9 17.1 4.9 17.1H17.1C18.1 17.1 18.5 15.9 17.8 15.3C16.8 14.5 16.1 13.6 16.1 12.3V9.5C16.1 6.2 14.3 3.6 11 3.6Z'
export default function render() {
  return [['defs', {}, GR()], ...ground(11.5, 21.4, 7.6),
    ...solid(ell(11, 18.1, 2, 1.8), CL, 'wm-a'),
    ...solid(ell(11, 3.2, 1.2), C),
    ...solid(BELL, C),
    S('M7.6 9.3C7.7 7.3 8.6 5.8 10.1 5.3', SN, 0.8, 0.75, 'wm-shine'),
    S('M5.2 16.2H16.8', SH, 0.5, 0.18),
    ...badge(17.8, 17.6)]
}
