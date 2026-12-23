// forge/hand/soft3d/pilcrow.mjs: the paragraph mark: a filled bowl and two level stems cut from one even weight.
const N = 'pilcrow'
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
// one glyph made of several motion parts: walls, then lit bevels, then faces, so the parts join without seams. parts: [d, w, cls]
const glyphs = (parts, c, dx = 0.4, dy = 0.8) => [
  ...parts.flatMap(([d, w, cls]) => [S(wall(d, dx, dy), c, w, 1, cls), S(wall(d, dx, dy), SH, w, 0.36, cls)]),
  ...parts.flatMap(([d, w, cls]) => [S(d, c, w, 1, cls), S(d, SN, w, 0.5, cls)]),
  ...parts.flatMap(([d, w, cls]) => [S(mv(d, 0.13, 0.17), c, w - 0.46, 1, cls), S(mv(d, 0.13, 0.17), u(1), w - 0.46, 1, cls)])]
const GR = () => ['defs', {}, [
  ['linearGradient', { id: id(1), gradientUnits: 'userSpaceOnUse', x1: 4, y1: 2, x2: 20, y2: 22 }, [stop(0, SN, 0.3), stop(0.42, SN, 0.03), stop(0.62, SH, 0), stop(1, SH, 0.1)]],
]]
export default function render() {
  return [GR(),
    ...ground(13.4, 22, 7.4),
    ...glyphs([['M13 4.5V19.3M13 4.5H9A3.9 3.9 0 0 0 9 12.3H13M7.7 6.9H13M7 8.4H13M7.7 9.9H13', 3, 'wm-k'], ['M13 4.5H18.2V19.3', 3, 'wm-a']], v('c1', '#4F7FE8')),
    S('M4.52 8.01A4.5 4.5 0 0 1 8.61 3.92H15', SN, 0.65, 0.65, 'wm-shine'),
    S('M17.6 7V17.6', SN, 0.6, 0.65, 'wm-shine'),
  ]
}
