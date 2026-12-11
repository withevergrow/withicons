// forge/hand/soft3d/cast.mjs — a puffy filled screen slab (purple body, dark glass inset) with its lower-left corner
// scooped out around blue cast waves, so it sits with the filled soft3d devices (the old thin frame looked flat).
// Roles: body c1, glass ink, waves c2. Motion: screen wm-k, waves wm-a (pulse from the corner at 2,20).
const N = 'cast'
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
const C1 = v('c1', '#8A66DE'), C2 = v('c2', '#4FB2F0'), INK = v('ink', '#232733')
// the slab with a quarter-disc scoop (r 9.4 around 2.8,19.2) at the lower left
const BODY = 'M2 10.3V6.5A2.5 2.5 0 0 1 4.5 4H19.5A2.5 2.5 0 0 1 22 6.5V16.5A2.5 2.5 0 0 1 19.5 19H12.2A9.4 9.4 0 0 0 2 10.3Z'
const GLASS = 'M4 7.86V7A1 1 0 0 1 5 6H19A1 1 0 0 1 20 7V16A1 1 0 0 1 19 17H13.99A11.4 11.4 0 0 0 4 7.86Z'
export default function render() {
  return [
    ['defs', {}, GR()],
    ...ground(12.4, 21.3, 8.8),
    ...solid(BODY, C1, 'wm-k'),
    S('M4.5 5.1H19.4', SN, 0.6, { 'stroke-opacity': 0.6 }, 'wm-shine'),
    P(GLASS, { fill: INK }, 'wm-k'),
    P('M14.2 6.6H17.6L12.4 12.4H9Z', { fill: C2, 'fill-opacity': 0.3 }, 'wm-shine'),
    // the waves and the source dot
    S('M2.8 12.3A6.9 6.9 0 0 1 9.7 19.2', C2, 2, {}, 'wm-a'),
    S('M2.8 12.3A6.9 6.9 0 0 1 9.7 19.2', u(1), 2, {}, 'wm-a'),
    S('M2.8 15.6A3.6 3.6 0 0 1 6.4 19.2', C2, 2, {}, 'wm-a'),
    S('M2.8 15.6A3.6 3.6 0 0 1 6.4 19.2', u(1), 2, {}, 'wm-a'),
    ...solid(ell(2.8, 19.2, 1.45), C2, 'wm-a'),
    P(ell(2.4, 18.8, 0.4), { fill: SN, 'fill-opacity': 0.8 }, 'wm-shine'),
  ]
}
