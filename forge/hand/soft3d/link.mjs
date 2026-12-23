// forge/hand/soft3d/link.mjs: two whole chain links on the diagonal, truly interlocked: each passes over the other once.
const N = 'link'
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
    ...ground(11.8, 21.9, 8.4),
    ...glyph('M4.94 13.21L7.91 10.24A3.5 3.5 -45 0 1 12.86 15.19L9.89 18.16A3.5 3.5 -45 0 1 4.94 13.21Z', v('c1', '#4F7FE8'), 2.5, 'wm-k'),
    ...glyph('M10.74 7.41L13.71 4.44A3.5 3.5 -45 0 1 18.66 9.39L15.69 12.36A3.5 3.5 -45 0 1 10.74 7.41Z', v('c1', '#4F7FE8'), 2.5, 'wm-a'),
    // the near link's rim passes back over the far one
    S(wall('M13.44 11.02A3.5 3.5 -45 0 1 13.65 13.97'), v('c1', '#4F7FE8'), 2.5, 1, 'wm-k', 'butt'), S(wall('M13.11 10.52A3.5 3.5 -45 0 1 13.65 13.97'), SH, 2.5, 0.36, 'wm-k', 'butt'),
    S('M12.78 10.15A3.5 3.5 -45 0 1 12.86 15.19L11.87 16.18', v('c1', '#4F7FE8'), 2.5, 1, 'wm-k', 'butt'), S('M12.78 10.15A3.5 3.5 -45 0 1 12.86 15.19L11.87 16.18', SN, 2.5, 0.5, 'wm-k', 'butt'),
    S(mv('M12.49 9.91A3.5 3.5 -45 0 1 12.86 15.19L11.59 16.46', 0.13, 0.17), v('c1', '#4F7FE8'), 2.04, 1, 'wm-k', 'butt'), S('M12.49 9.91A3.5 3.5 -45 0 1 12.86 15.19L11.59 16.46', u(1), 2.04, 1, 'wm-k', 'butt'),
    S('M4.73 12.71L6.85 10.59', SN, 0.6, 0.65, 'wm-shine'),
    S('M10.67 6.77L12.79 4.65', SN, 0.6, 0.65, 'wm-shine'),
  ]
}
