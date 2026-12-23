// forge/hand/soft3d/code-xml.mjs: an XML tag: two even blue angle brackets drawn close around a steep purple slash, the sibling of code.
const N = 'code-xml'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130')
const SN = v('shine', '#FFFFFF')
const INK = v('ink', '#2B2F3A')
const id = n => `wg-soft3d-${N}-${n}`
const u = n => `url(#${id(n)})`
const stop = (o, c, op) => ['stop', { offset: o, 'stop-color': c, 'stop-opacity': op }]
const P = (d, a, cls = 'wm-k') => ['path', { d, ...a, class: cls }]
const F = (d, c, op = 1, cls = 'wm-k') => P(d, { fill: c, ...(op < 1 ? { 'fill-opacity': op } : {}) }, cls)
const S = (d, stroke, w, op = 1, cls = 'wm-k') => P(d, { fill: 'none', stroke, 'stroke-width': f(w), ...(op < 1 ? { 'stroke-opacity': op } : {}), 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, cls)
const ell = (x, y, rx, ry = rx) => `M${f(x - rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x + rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x - rx)} ${f(y)}Z`
// move an absolute path; wall() stacks moved copies into the lower-right thickness
const mv = (d, dx, dy) => d.replace(/([MLCQHVA])([^MLCQHVAZ]*)/g, (m, c, s) => c + s.trim().split(/[\s,]+/).filter(Boolean).map(Number)
  .map((x, i) => c === 'H' ? x + dx : c === 'V' ? x + dy : c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx)).map(f).join(' '))
const wall = (d, dx = 0.4, dy = 0.65, n = 4) => Array.from({ length: n }, (_, i) => mv(d, dx * (i + 1) / n, dy * (i + 1) / n)).join('')
const ground = (cx, cy, rx, ry = 1.15) => [[1, 0.06], [0.8, 0.08], [0.6, 0.11]].map(([k, o]) => F(ell(cx, cy, rx * k, ry * k), SH, o, 'wm-shadow'))
// studio light: 0 pillow light from the upper left, 1 a diagonal tone, 2 across a drum
const LIGHTS = () => [
  ['radialGradient', { id: id(0), cx: 0.32, cy: 0.25, r: 0.95 }, [stop(0, SN, 0.55), stop(0.38, SN, 0.07), stop(0.68, SH, 0), stop(1, SH, 0.3)]],
  ['linearGradient', { id: id(1), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.34), stop(0.42, SN, 0), stop(0.62, SH, 0), stop(1, SH, 0.24)]],
  ['linearGradient', { id: id(2), x1: 0, y1: 0, x2: 1, y2: 0 }, [stop(0, SN, 0.12), stop(0.22, SN, 0.42), stop(0.5, SN, 0), stop(1, SH, 0.36)]],
]
// the leading defs node, with only the gradients the drawing uses
const fin = out => { const s = JSON.stringify(out); return [['defs', {}, LIGHTS().filter(g => s.includes(`#${g[1].id})`))], ...out] }
// a pillowy solid: thickness, the face, its light, a faint rim
const solid = (d, c, cls = 'wm-k', { g = 0, rim = 0.14, dx, dy } = {}) => [F(wall(d, dx, dy), c, 1, cls), F(wall(d, dx, dy), SH, 0.3, cls), F(d, c, 1, cls), F(d, u(g), 1, cls),
  ...(rim ? [S(d, INK, 0.35, rim, cls)] : [])]
// a round tube along a centre line: thickness, body, a slim top-left gloss
const tube = (d, c, w, cls = 'wm-k', gloss = d) => [S(mv(d, 0.3, 0.55), c, w, 1, cls), S(mv(d, 0.3, 0.55), SH, w, 0.3, cls), S(d, c, w, 1, cls),
  ...(gloss ? [S(mv(gloss, -w * 0.16, -w * 0.18), SN, w * 0.2, 0.5, 'wm-shine')] : [])]
const C = v('c1', '#3D7FE0'), A = v('c2', '#8A66DE')
export default function render() {
  return fin([
    ...ground(12, 21.4, 8.4, 0.9),
    ...tube('M6.9 7.2L2.3 11.8L6.9 16.4', C, 2.5), ...tube('M17 7.2L21.6 11.8L17 16.4', C, 2.5),
    ...tube('M14 4.2L9.9 19.2', A, 2.5, 'wm-a'),
  ])
}
