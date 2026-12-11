// forge/hand/soft3d/bot-message-square.mjs — a puffy blue chat bubble with a tail at the lower left, a dark visor face with two
// glowing eyes and an antenna with a bright ball on top, so it reads as a bot talking (the generated grey bubble was pale
// and lacked the antenna). Roles: bubble c1, visor ink, eyes c2, antenna ball accent. Motion: eyes wm-a (blink at 12,10.25).
const N = 'bot-message-square'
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
const C1 = v('c1', '#3D8BEB'), EYE = v('c2', '#7FF0FF'), INK = v('ink', '#232733'), ACC = v('accent', '#FF7A59'), MET = v('c4', '#C9D1DC')
const BUBBLE = 'M5 5.5H19A3 3 0 0 1 22 8.5V15A3 3 0 0 1 19 18H8.6L4.6 21.05C4 21.5 3.2 21.1 3.2 20.35V17.45C2.45 16.9 2 16 2 15V8.5A3 3 0 0 1 5 5.5Z'
const VISOR = rr(5, 8.25, 14, 5.5, 2.75)
export default function render() {
  return [
    ['defs', {}, GR()],
    ...ground(12.5, 21.4, 8.6),
    // antenna: a silver stalk on a nub, a bright ball on top
    S('M12 5.6V3.2', MET, 1.2, {}, 'wm-k'), S('M12 5.6V3.2', u(1), 1.2, {}, 'wm-k'),
    P(rr(10.4, 4.7, 3.2, 1.3, 0.6), { fill: MET }, 'wm-k'),
    ...solid(ell(12, 2.2, 1.5), ACC, 'wm-k'),
    P(ell(11.5, 1.7, 0.45), { fill: SN, 'fill-opacity': 0.8 }, 'wm-shine'),
    // the bubble
    ...solid(BUBBLE, C1, 'wm-k'),
    S('M5 6.7H18.6', SN, 0.6, { 'stroke-opacity': 0.6 }, 'wm-shine'),
    S('M3.2 9V14.5', SN, 0.5, { 'stroke-opacity': 0.45 }, 'wm-shine'),
    // the visor: dark glass inset, a soft reflection
    P(rr(5, 8.65, 14, 5.5, 2.75), { fill: SN, 'fill-opacity': 0.35 }, 'wm-k'),
    P(VISOR, { fill: INK }, 'wm-k'),
    P('M6.6 9.15H16.4', { fill: 'none', stroke: SN, 'stroke-width': 0.5, 'stroke-opacity': 0.3, 'stroke-linecap': 'round' }, 'wm-shine'),
    // eyes: a glow halo and a bright lens
    P(ell(9.3, 11, 1.7, 1.8), { fill: EYE, 'fill-opacity': 0.22 }, 'wm-a'),
    P(ell(14.7, 11, 1.7, 1.8), { fill: EYE, 'fill-opacity': 0.22 }, 'wm-a'),
    P(ell(9.3, 11, 1, 1.25), { fill: EYE }, 'wm-a'),
    P(ell(14.7, 11, 1, 1.25), { fill: EYE }, 'wm-a'),
    P(ell(9.0, 10.55, 0.32), { fill: SN, 'fill-opacity': 0.9 }, 'wm-shine'),
    P(ell(14.4, 10.55, 0.32), { fill: SN, 'fill-opacity': 0.9 }, 'wm-shine'),
  ]
}
