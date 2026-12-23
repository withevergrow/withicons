// forge/hand/soft3d/music-note.mjs: one eighth note: a tilted oval head, a straight stem and a single swept flag, cut as one solid.
const N = 'music-note'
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
    ...ground(9.4, 22.2, 6.6),
    ...solid('M3.97 18.9A4.4 3.5 -20 1 1 12.23 15.9A4.4 3.5 -20 1 1 3.97 18.9ZM10.5 1.8H11.8A0.6 0.6 0 0 1 12.4 2.4V16.8A0.6 0.6 0 0 1 11.8 17.4H10.5A0.6 0.6 0 0 1 9.9 16.8V2.4A0.6 0.6 0 0 1 10.5 1.8ZM11.4 1.8C12 1.8 12.3 2 12.5 2.6C13.4 5.8 19.2 6.9 19.2 12.2C19.2 13.7 18.7 15 17.9 16C17.5 16.4 17 16.2 17.1 15.6C17.6 12.4 15.6 10.1 12.4 9.4H11.4Z', v('c1', '#8B63E0'), 'wm-k', 0, 0, 0.55, 0.8),
    S('M10.7 3V13', SN, 0.6, 0.6, 'wm-shine'),
    S('M5.29 16.8A2.7 2.7 0 0 1 6.98 14.96', SN, 0.7, 0.7, 'wm-shine'),
  ]
}
