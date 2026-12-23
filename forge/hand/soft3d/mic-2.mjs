// forge/hand/soft3d/mic-2.mjs: a wide desk microphone: silver grille dome over a graphite body, a band between them, on a round weighted base.
const N = 'mic-2'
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
const GR = () => ['defs', {}, [
  ['radialGradient', { id: id(0), cx: 0.32, cy: 0.25, r: 0.95 }, [stop(0, SN, 0.55), stop(0.38, SN, 0.07), stop(0.68, SH, 0), stop(1, SH, 0.3)]],
  ['linearGradient', { id: id(1), gradientUnits: 'userSpaceOnUse', x1: 4, y1: 2, x2: 20, y2: 22 }, [stop(0, SN, 0.3), stop(0.42, SN, 0.03), stop(0.62, SH, 0), stop(1, SH, 0.1)]],
]]
export default function render() {
  return [GR(),
    ...ground(12, 22, 7.4),
    ...solid(ell(12, 20, 6, 1.5), v('c1', '#535B6B'), 'wm-a', 0, 0.2, 0.15, 0.7),
    S('M7.6 19.5C9 18.9 11 18.75 13 18.8', SN, 0.5, 0.55, 'wm-shine'),
    ...tube('M12 14.4V19.4', v('c2', '#C3CAD6'), 1.9, 'wm-a', 'butt'),
    ...solid('M12 1.6H12A5 5 0 0 1 17 6.6V10.2A5 5 0 0 1 12 15.2H12A5 5 0 0 1 7 10.2V6.6A5 5 0 0 1 12 1.6Z', v('c1', '#535B6B'), 'wm-k', 0, 0.2),
    P(wall('M7 8.4V6.6A5 5 0 0 1 17 6.6V8.4Z'), { fill: v('c2', '#C3CAD6') }), P(wall('M7 8.4V6.6A5 5 0 0 1 17 6.6V8.4Z'), { fill: SH, 'fill-opacity': 0.32 }), P('M7 8.4V6.6A5 5 0 0 1 17 6.6V8.4Z', { fill: v('c2', '#C3CAD6') }), P('M7 8.4V6.6A5 5 0 0 1 17 6.6V8.4Z', { fill: u(0) }),
    S('M9.5 3.6V7.6M12 2.8V7.6M14.5 3.6V7.6M8 5.4H16', SH, 0.55, 0.32),
    ...solid('M7.4 7.7H16.6A1 1 0 0 1 17.6 8.7V8.7A1 1 0 0 1 16.6 9.7H7.4A1 1 0 0 1 6.4 8.7V8.7A1 1 0 0 1 7.4 7.7Z', v('c2', '#C3CAD6'), 'wm-a', 0, 0.2, 0.1, 0.35),
    P(ell(12, 12.2, 0.8), { fill: v('accent', '#E8392E') }),
    S('M7.6 8.3H12.6', SN, 0.5, 0.85, 'wm-shine'),
  ]
}
