// forge/hand/soft3d/wifi-off.mjs: the wifi drawing, whole, with the family's raised red off badge on the lower right.
const N = 'wifi-off'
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
// a glossy ball with a specular arc
const ball = (x, y, r, c, cls = 'wm-k') => [...solid(ell(x, y, r), c, cls, { rim: 0.12, dx: r * 0.13, dy: r * 0.2 }),
  S(`M${f(x - r * 0.62)} ${f(y - r * 0.12)}A${f(r * 0.66)} ${f(r * 0.66)} 0 0 1 ${f(x - r * 0.12)} ${f(y - r * 0.62)}`, SN, Math.max(0.45, r * 0.2), 0.85, 'wm-shine')]
// a white raised stroke on a coloured face
const raised = (d, w, cls = 'wm-s') => [S(mv(d, 0.14, 0.26), SH, w, 0.28, cls), S(d, SN, w, 1, cls)]
// a white raised glyph (strokes, or a filled shape) with a soft dark edge, so it survives pale badge colours
const edged = (d, w, cls = 'wm-s') => w ? [S(d, SH, w + 0.6, 0.34, cls), S(mv(d, 0.14, 0.26), SH, w, 0.28, cls), S(d, SN, w, 1, cls)]
  : [S(d, SH, 0.6, 0.34, cls), F(mv(d, 0.14, 0.26), SH, 0.28, cls), F(d, SN, 1, cls)]
// the family badge: a small raised disc lying on top of the whole object, white halo, contact shadow, thin edge
const disc = (x, y, r, c, cls = 'wm-s') => [F(ell(x + 0.35, y + 0.75, r + 0.3), SH, 0.16, cls), F(ell(x, y, r + 0.5), SN, 0.94, cls),
  ...solid(ell(x, y, r), c, cls, { rim: 0, dx: 0.25, dy: 0.45 }), S(ell(x, y, r), SH, 0.3, 0.22, cls),
  S(`M${f(x - r * 0.76)} ${f(y - r * 0.24)}A${f(r * 0.8)} ${f(r * 0.8)} 0 0 1 ${f(x - r * 0.24)} ${f(y - r * 0.76)}`, SN, 0.45, 0.6, 'wm-shine')]
// one storage drum: side, lit top disc, a status light
const drum = (x, y, rx, h, c, led, cls = 'wm-k') => { const ry = rx * 0.32, side = `M${f(x - rx)} ${f(y)}V${f(y + h)}A${f(rx)} ${f(ry)} 0 0 0 ${f(x + rx)} ${f(y + h)}V${f(y)}Z`, top = ell(x, y, rx, ry)
  return [F(mv(side, 0, 0.7), c, 1, cls), F(mv(side, 0, 0.7), SH, 0.42, cls), F(side, c, 1, cls), F(side, u(2), 1, cls),
    F(top, c, 1, cls), F(top, SN, 0.32, cls), F(top, u(1), 1, cls), S(`M${f(x - rx + 0.2)} ${f(y + 0.2)}A${f(rx)} ${f(ry)} 0 0 0 ${f(x + rx - 0.2)} ${f(y + 0.2)}`, SN, 0.35, 0.6, 'wm-shine'),
    F(ell(x + rx * 0.52, y + ry + h * 0.47, 0.6), led, 1, cls)] }
const C = v('c1', '#3D8BF2'), BG = v('c2', '#E5383B')
const arc = (r, a = 45) => { const t = a * Math.PI / 180, x = r * Math.sin(t), y = r * Math.cos(t); return `M${f(12 - x)} ${f(18 - y)}A${r} ${r} 0 0 1 ${f(12 + x)} ${f(18 - y)}` }
export default function render() {
  return fin([
    ...ground(12, 21.9, 7, 1),
    ...[[13], [8.8], [4.6, 48]].flatMap(([r, a]) => [...tube(arc(r, a), C, 2.4, 'wm-k', null), S(arc(r, a), u(0), 2.4), S(arc(r + 0.45, (a || 45) * 0.6), SN, 0.55, 0.65, 'wm-shine')]),
    ...ball(12, 18.2, 1.8, C),
    ...disc(18.7, 17.6, 4, BG), ...edged('M16.95 19.35L20.45 15.85', 1.4),
  ])
}
