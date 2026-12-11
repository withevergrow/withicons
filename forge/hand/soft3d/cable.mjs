// forge/hand/soft3d/cable.mjs — one smooth S-shaped blue cord joining two chunky plugs, the top one facing left and the
// bottom one facing right, each with a silver contact tip and a collar (the generated loop was busy and its plugs unclear).
// Roles: cord and plug bodies c1, tips c2, slots ink. Motion: cord wm-k, plugs wm-a (pulse around 12,12).
const N = 'cable'
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF')
const f = n => +(+n).toFixed(2)
const id = n => `wg-soft3d-${N}-${n}`, u = n => `url(#${id(n)})`
const stop = (o, c, op) => ['stop', op == null ? { offset: o, 'stop-color': c } : { offset: o, 'stop-color': c, 'stop-opacity': op }]
const P = (d, a, cls) => ['path', { d, ...a, class: cls }]
const S = (d, stroke, w, extra, cls) => P(d, { fill: 'none', stroke, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', ...extra }, cls)
const ell = (x, y, rx, ry = rx) => `M${f(x - rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x + rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x - rx)} ${f(y)}Z`
const rr = (x, y, w, h, r) => `M${f(x + r)} ${f(y)}H${f(x + w - r)}A${r} ${r} 0 0 1 ${f(x + w)} ${f(y + r)}V${f(y + h - r)}A${r} ${r} 0 0 1 ${f(x + w - r)} ${f(y + h)}H${f(x + r)}A${r} ${r} 0 0 1 ${f(x)} ${f(y + h - r)}V${f(y + r)}A${r} ${r} 0 0 1 ${f(x + r)} ${f(y)}Z`
// move an absolute path; wall() stacks a few moved copies into the body's lower-right thickness
const mv = (d, dx, dy) => d.replace(/([MLCQSHVA])([^MLCQSHVAZ]*)/g, (m, c, s) => c + s.trim().split(/[\s,]+/).filter(Boolean).map(Number)
  .map((x, i) => c === 'H' ? x + dx : c === 'V' ? x + dy : c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx)).map(f).join(' '))
const wall = (d, dx = 0.45, dy = 0.55, n = 3) => Array.from({ length: n }, (_, i) => mv(d, dx * (i + 1) / n, dy * (i + 1) / n)).join('')
const ground = (cx, cy, rx) => [[1, 0.06], [0.8, 0.08], [0.6, 0.11]].map(([k, o]) => P(ell(cx, cy, f(rx * k), f(1.35 * k)), { fill: SH, 'fill-opacity': o }, 'wm-shadow'))
// face light from the upper left (0), a diagonal tone for rods and cords (1)
const GR = () => [
  ['radialGradient', { id: id(0), cx: 0.32, cy: 0.25, r: 0.95 }, [stop(0, SN, 0.5), stop(0.38, SN, 0.06), stop(0.68, SH, 0), stop(1, SH, 0.3)]],
  ['linearGradient', { id: id(1), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.34), stop(0.42, SN, 0), stop(0.62, SH, 0), stop(1, SH, 0.24)]],
]
// a solid: thickness wall (colour + shade), the face, its light
const solid = (d, c, cls, g = 0) => [P(wall(d), { fill: c }, cls), P(wall(d), { fill: SH, 'fill-opacity': 0.28 }, cls), P(d, { fill: c }, cls), P(d, { fill: u(g) }, cls)]
const C1 = v('c1', '#4A86F0'), MET = v('c2', '#D3D9E2'), INK = v('ink', '#232733')
const CORD = 'M10.2 6C15 6 16 9 12 12C8 15 9 18 13.8 18'
// a plug facing left at the top (s = 1) or its point mirror at the bottom (s = -1)
const pm = (x, y, s) => s > 0 ? [x, y] : [24 - x, 24 - y]
const box = (x0, y0, x1, y1, r, s) => { const [a, b] = pm(x0, y0, s), [c, d] = pm(x1, y1, s); return rr(Math.min(a, c), Math.min(b, d), Math.abs(c - a), Math.abs(d - b), r) }
const plug = s => [
  ...solid(box(1.9, 4.5, 5, 7.5, 0.5, s), MET, 'wm-a', 1),
  P(box(2.6, 5.15, 3.9, 5.75, 0.2, s), { fill: INK, 'fill-opacity': 0.75 }, 'wm-a'),
  P(box(2.6, 6.25, 3.9, 6.85, 0.2, s), { fill: INK, 'fill-opacity': 0.75 }, 'wm-a'),
  ...solid(box(8.6, 4.75, 10.6, 7.25, 0.7, s), C1, 'wm-a'),
  ...solid(box(4.6, 3.5, 9.6, 8.5, 1.5, s), C1, 'wm-a'),
  S(s > 0 ? 'M5.9 4.35H8.4' : 'M15.6 16.35H18.1', SN, 0.55, { 'stroke-opacity': 0.65 }, 'wm-shine'),
]
export default function render() {
  return [
    ['defs', {}, GR()],
    ...ground(12, 21.3, 8.4),
    // the cord: a shaded underside, the body, a lit top edge
    S('M10.2 6.45C15.2 6.45 16.4 9.4 12.3 12.4C8.4 15.3 9.4 18.45 13.8 18.45', SH, 2.8, { 'stroke-opacity': 0.3 }, 'wm-k'),
    S(CORD, C1, 2.8, {}, 'wm-k'),
    S(CORD, u(1), 2.8, {}, 'wm-k'),
    S('M11 5.55C13.4 5.6 15.1 6.4 15.7 7.8M11.2 11.9C9.4 13.4 8.9 14.9 9.3 16.2', SN, 0.55, { 'stroke-opacity': 0.6 }, 'wm-shine'),
    ...plug(1),
    ...plug(-1),
  ]
}
