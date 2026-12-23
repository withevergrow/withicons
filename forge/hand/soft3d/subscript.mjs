// forge/hand/soft3d/subscript.mjs: a clean x with a small lowered 2 at its lower right (same parts as superscript).
const N = 'subscript'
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
// extruded type and chain: one centre line, one weight; wall, lit bevel, face, one light across the whole glyph
const glyph = (d, c, w, cls = 'wm-k', dx = 0.4, dy = 0.8) => [S(wall(d, dx, dy), c, w, 1, cls), S(wall(d, dx, dy), SH, w, 0.36, cls),
  S(d, c, w, 1, cls), S(d, SN, w, 0.5, cls), S(mv(d, 0.13, 0.17), c, w - 0.46, 1, cls), S(d, u(1), w, 1, cls)]
const GR = () => ['defs', {}, [
  ['linearGradient', { id: id(1), gradientUnits: 'userSpaceOnUse', x1: 4, y1: 2, x2: 20, y2: 22 }, [stop(0, SN, 0.3), stop(0.42, SN, 0.03), stop(0.62, SH, 0), stop(1, SH, 0.1)]],
]]
export default function render() {
  return [GR(),
    ...ground(13, 22, 8.6),
    ...glyph('M3.8 3.8L12.2 13.7M12.2 3.8L3.8 13.7', v('c1', '#4F7FE8'), 3.4, 'wm-k'),
    S('M3.7 4.8L6 7.5', SN, 0.6, 0.65, 'wm-shine'),
    ...glyph('M16.1 13.43A2.33 2.33 0 1 1 20.74 13.85C20.71 16.23 17.05 17.09 16.2 19.75L20.85 19.75', v('c2', '#FF8A4C'), 2.3, 'wm-a', 0.3, 0.6),
  ]
}
