// forge/hand/soft3d/speaker.mjs: a loudspeaker cabinet seen front-on: graphite box, silver-ringed tweeter and a large woofer cone.
const N = 'speaker'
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
const GR = () => ['defs', {}, [
  ['radialGradient', { id: id(0), cx: 0.32, cy: 0.25, r: 0.95 }, [stop(0, SN, 0.55), stop(0.38, SN, 0.07), stop(0.68, SH, 0), stop(1, SH, 0.3)]],
  ['radialGradient', { id: id(2), cx: 0.5, cy: 0.5, r: 0.5 }, [stop(0, SH, 0.5), stop(0.5, SN, 0.05), stop(1, SN, 0.22)]],
]]
export default function render() {
  return [GR(),
    ...ground(12.3, 22.2, 7.8),
    ...solid('M7.1 1.5H16.1A2.2 2.2 0 0 1 18.3 3.7V18.7A2.2 2.2 0 0 1 16.1 20.9H7.1A2.2 2.2 0 0 1 4.9 18.7V3.7A2.2 2.2 0 0 1 7.1 1.5Z', v('c1', '#535B6B'), 'wm-k', 0, 0.2, 0.9, 0.7),
    S('M7.2 2.6H14.6', SN, 0.6, 0.55, 'wm-shine'),
    ...solid(ell(11.7, 6, 2.2), v('c2', '#C3CAD6'), 'wm-k', 0, 0, 0.1, 0.3),
    P(ell(11.7, 6, 1.45), { fill: v('ink', '#262A36') }), P(ell(11.4, 5.6, 0.5), { fill: SN, 'fill-opacity': 0.7 }, 'wm-shine'),
    ...solid(ell(11.7, 14.3, 5), v('c2', '#C3CAD6'), 'wm-a', 0, 0, 0.15, 0.4),
    P(ell(11.7, 14.3, 4), { fill: v('ink', '#262A36') }, 'wm-a'),
    P(ell(11.7, 14.3, 4), { fill: u(2) }, 'wm-a'),
    ...solid(ell(11.7, 14.3, 1.6), v('c2', '#C3CAD6'), 'wm-a', 0, 0, 0.1, 0.25),
    S('M8.8 13.52A3 3 0 0 1 10.92 11.4', SN, 0.6, 0.5, 'wm-shine'),
  ]
}
