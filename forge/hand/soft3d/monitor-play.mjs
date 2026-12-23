// forge/hand/soft3d/monitor-play.mjs: the silver desktop monitor of monitor.mjs with a violet token and a white play triangle on its glass.
const N = 'monitor-play'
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
// a pillowy solid: wall below, the face, its light, a faint rim
const solid = (d, c, cls = 'wm-k', g = 0, rim = 0.16, dx, dy) => [P(wall(d, dx, dy), { fill: c }, cls), P(wall(d, dx, dy), { fill: SH, 'fill-opacity': 0.32 }, cls), P(d, { fill: c }, cls), P(d, { fill: u(g) }, cls),
  ...(rim ? [P(d, { fill: 'none', stroke: SH, 'stroke-width': 0.35, 'stroke-opacity': rim, 'stroke-linejoin': 'round' }, cls)] : [])]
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
]]
const C1 = v('c1', '#C9CFD8')
export default function render() {
  return [GR(),
    P(ell(12, 21.6, 6.5, 0.9), { fill: SH, 'fill-opacity': 0.14 }, 'wm-shadow'),
    P('M10.6 16H13.4L13.9 19.6H10.1Z', { fill: v('c2', '#9AA3B0') }, 'wm-a'), P('M10.6 16H13.4L13.9 19.6H10.1Z', { fill: SH, 'fill-opacity': 0.18 }, 'wm-a'),
    P(ell(12, 20.2, 5, 1.2), { fill: C1 }, 'wm-a'), P(ell(12, 20.2, 5, 1.2), { fill: u(0) }, 'wm-a'),
    S('M8.4 19.7H15.6', SN, 0.5, 0.6, 'wm-shine'),
    P('M4.5 3H19.5A2.5 2.5 0 0 1 22 5.5V14A2.5 2.5 0 0 1 19.5 16.5H4.5A2.5 2.5 0 0 1 2 14V5.5A2.5 2.5 0 0 1 4.5 3Z', { fill: C1 }), P('M4.5 3H19.5A2.5 2.5 0 0 1 22 5.5V14A2.5 2.5 0 0 1 19.5 16.5H4.5A2.5 2.5 0 0 1 2 14V5.5A2.5 2.5 0 0 1 4.5 3Z', { fill: u(0) }),
    P('M4.9 4.9H19.1A1 1 0 0 1 20.1 5.9V13.6A1 1 0 0 1 19.1 14.6H4.9A1 1 0 0 1 3.9 13.6V5.9A1 1 0 0 1 4.9 4.9Z', { fill: v('ink', '#262A36') }),
    S('M4.6 3.9H19.4', SN, 0.6, 0.7, 'wm-shine'),
    ...token(12, 9.55, 3.85, v('accent', '#8058E8'), 'M10.6 7.8Q10.6 7.2 11.11 7.52L13.89 9.23Q14.4 9.55 13.89 9.87L11.11 11.58Q10.6 11.9 10.6 11.3Z', 0, 'wm-s', 0),
  ]
}
