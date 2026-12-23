// forge/hand/soft3d/quote.mjs: a pair of smooth closing quotation marks, round heads with one clean tapering tail each.
const N = 'quote'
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
]]
export default function render() {
  return [GR(),
    ...ground(11.4, 22, 8.4),
    ...solid('M2.6 8.3A4 4 0 0 1 10.6 8.3C10.6 13.4 8.5 17.2 4.9 19.1C4 19.5 3.3 18.6 3.9 17.9C5.3 16.3 6.2 14.4 6.4 12.3A4 4 0 0 1 2.6 8.3Z', v('c1', '#4F7FE8'), 'wm-k', 0, 0, 0.45, 0.8),
    ...solid('M13.4 8.3A4 4 0 0 1 21.4 8.3C21.4 13.4 19.3 17.2 15.7 19.1C14.8 19.5 14.1 18.6 14.7 17.9C16.1 16.3 17 14.4 17.2 12.3A4 4 0 0 1 13.4 8.3Z', v('c1', '#4F7FE8'), 'wm-k', 0, 0, 0.45, 0.8),
    S('M3.74 7.8A2.9 2.9 0 0 1 6.2 5.43', SN, 0.7, 0.65, 'wm-shine'),
    S('M14.54 7.8A2.9 2.9 0 0 1 17 5.43', SN, 0.7, 0.65, 'wm-shine'),
  ]
}
