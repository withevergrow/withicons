// forge/hand/soft3d/microphone-off.mjs: the whole microphone of microphone.mjs with a small red off badge (white bar) on its lower right.
const N = 'microphone-off'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF')
const id = n => `wg-soft3d-${N}-${n}`, u = n => `url(#${id(n)})`
const stop = (o, c, op) => ['stop', op == null ? { offset: o, 'stop-color': c } : { offset: o, 'stop-color': c, 'stop-opacity': op }]
const P = (d, a, cls = 'wm-k') => ['path', { d, ...a, class: cls }]
const S = (d, stroke, w, op = 1, cls = 'wm-k', cap = 'round') => P(d, { fill: 'none', stroke, 'stroke-width': f(w), ...(op < 1 ? { 'stroke-opacity': op } : {}), 'stroke-linecap': cap, 'stroke-linejoin': 'round' }, cls)
const ell = (x, y, rx, ry = rx) => `M${f(x - rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x + rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x - rx)} ${f(y)}Z`
// move an absolute path; wall() stacks moved copies into the lower-right thickness
const mv = (d, dx, dy) => d.replace(/([MLCQHVA])([^MLCQHVAZ]*)/g, (m, c, s) => c + s.trim().split(/[\s,]+/).filter(Boolean).map(Number)
  .map((x, i) => c === 'H' ? x + dx : c === 'V' ? x + dy : c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx)).map(f).join(' '))
const wall = (d, dx = 0.4, dy = 0.75, n = 3) => Array.from({ length: n }, (_, i) => mv(d, dx * (i + 1) / n, dy * (i + 1) / n)).join('')
const ground = (cx, cy, rx) => [[1, 0.06], [0.8, 0.08], [0.6, 0.11]].map(([k, o]) => P(ell(cx, cy, f(rx * k), f(1.15 * k)), { fill: SH, 'fill-opacity': o }, 'wm-shadow'))
// a pillowy solid: wall below, the face, its light, a faint rim
const solid = (d, c, cls = 'wm-k', g = 0, rim = 0.16, dx, dy) => [P(wall(d, dx, dy), { fill: c }, cls), P(wall(d, dx, dy), { fill: SH, 'fill-opacity': 0.32 }, cls), P(d, { fill: c }, cls), P(d, { fill: u(g) }, cls),
  ...(rim ? [P(d, { fill: 'none', stroke: SH, 'stroke-width': 0.35, 'stroke-opacity': rim, 'stroke-linejoin': 'round' }, cls)] : [])]
// a puffy tube along a centre line
const tube = (d, c, w, cls = 'wm-k', cap = 'round') => [S(mv(d, 0.25, 0.5), c, w, 1, cls, cap), S(mv(d, 0.25, 0.5), SH, w, 0.34, cls, cap), S(d, c, w, 1, cls, cap), S(d, u(1), w, 1, cls, cap), S(mv(d, -w * 0.16, -w * 0.18), SN, w * 0.24, 0.5, 'wm-shine', cap)]
// the badge: a small raised 3D disc with a white halo and its own contact shadow, white mark on top
const token = (cx, cy, r, c, mark, mw = 1.35, cls = 'wm-s', halo = 0.55) => [
  P(ell(cx + 0.35, cy + 0.8, r + halo * 0.6), { fill: SH, 'fill-opacity': 0.18 }, cls),
  ...(halo ? [P(ell(cx, cy, r + halo), { fill: SN, 'fill-opacity': 0.94 }, cls)] : []),
  ...solid(ell(cx, cy, r), c, cls, 0, 0, 0.25, 0.5),
  ...(mw ? [S(mv(mark, 0.12, 0.3), SH, mw, 0.3, cls), S(mark, SN, mw, 1, cls)] : [P(mv(mark, 0.12, 0.3), { fill: SH, 'fill-opacity': 0.3 }, cls), P(mark, { fill: SN }, cls)]),
  S(`M${f(cx - r * 0.74)} ${f(cy - r * 0.22)}A${f(r * 0.77)} ${f(r * 0.77)} 0 0 1 ${f(cx - r * 0.22)} ${f(cy - r * 0.74)}`, SN, 0.45, 0.6, 'wm-shine'),
]
const GR = () => ['defs', {}, [
  ['radialGradient', { id: id(0), cx: 0.32, cy: 0.25, r: 0.95 }, [stop(0, SN, 0.55), stop(0.38, SN, 0.07), stop(0.68, SH, 0), stop(1, SH, 0.3)]],
  ['linearGradient', { id: id(1), gradientUnits: 'userSpaceOnUse', x1: 4, y1: 2, x2: 20, y2: 22 }, [stop(0, SN, 0.3), stop(0.42, SN, 0.03), stop(0.62, SH, 0), stop(1, SH, 0.1)]],
]]
export default function render() {
  return [GR(),
    ...ground(11.4, 22.3, 6.4),
    
    ...solid('M7.7 19.7L14.3 19.7A0.9 0.9 0 0 1 15.2 20.6L15.2 20.6A0.9 0.9 0 0 1 14.3 21.5L7.7 21.5A0.9 0.9 0 0 1 6.8 20.6L6.8 20.6A0.9 0.9 0 0 1 7.7 19.7Z', v('c2', '#C3CAD6'), 'wm-a', 0, 0.16, 0.2, 0.45),
    ...tube('M11 16.6L11 19.9', v('c2', '#C3CAD6'), 1.9, 'wm-a', 'butt'),
    ...tube('M4 9.2L4 9.7A7 7 0 0 0 18 9.7L18 9.2', v('c2', '#C3CAD6'), 1.8, 'wm-a'),
    ...solid('M11 1.4L11 1.4A4.1 4.1 0 0 1 15.1 5.5L15.1 10.2A4.1 4.1 0 0 1 11 14.3L11 14.3A4.1 4.1 0 0 1 6.9 10.2L6.9 5.5A4.1 4.1 0 0 1 11 1.4Z', v('c1', '#535B6B'), 'wm-k', 0, 0.2),
    S('M9.4 5L12.8 5M9.4 7L12.8 7M9.4 9L12.8 9', SN, 0.75, 0.55),
    S('M8.1 5.4L8.1 10.4', SN, 0.7, 0.55, 'wm-shine'),
    ...token(17.9, 17.7, 4, v('accent', '#E8392E'), 'M16.06 19.54L19.74 15.86', 1.45),
  ]
}
