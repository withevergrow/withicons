// forge/hand/soft3d/dollar-sign.mjs: a real dollar sign: a smooth S with a short stroke through its top and bottom.
const N = 'dollar-sign'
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
    ...ground(12.2, 22.4, 6),
    ...glyphs([['M16.9 7.59C16.12 5.81 14.35 4.92 12 4.92C9.06 4.92 7.1 6.26 7.1 8.22C7.1 10.44 9.45 11.07 12 11.6C14.65 12.13 17 12.93 17 15.16C17 17.12 14.94 18.27 12 18.27C9.45 18.27 7.59 17.38 6.9 15.61', 3, 'wm-k'], ['M12 2.4V4.9M12 18.3V20.8', 3, 'wm-a']], v('c1', '#2FAE66')),
    S('M7.8 7.2C8.3 6 9.4 5 11 4.7', SN, 0.6, 0.65, 'wm-shine'),
  ]
}
