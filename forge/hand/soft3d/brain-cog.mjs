// forge/hand/soft3d/brain-cog.mjs: a soft 3D brain seen from above (two plump pink hemispheres, a few simple folds) with a distinct grey cog set into its lower right, ringed by a light rim so it never merges with the folds; replaces a busy brain with a cog lost in the folds. Roles (brain-cog palettes): brain c1, folds shadow, cog c2, rim edge. Motion: folds wm-a (flicker at 7 12), cog wm-s (spin at 17.5 16.5).
const N = 'brain-cog'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF'), INK = v('ink', '#2B2F3A')
const id = n => `wg-soft3d-${N}-${n}`, u = n => `url(#${id(n)})`
const stop = (o, c, op) => ['stop', op == null ? { offset: o, 'stop-color': c } : { offset: o, 'stop-color': c, 'stop-opacity': op }]
const P = (d, a, cls = 'wm-k') => ['path', { d, ...a, class: cls }]
const S = (d, stroke, w, op = 1, cls = 'wm-k') => P(d, { fill: 'none', stroke, 'stroke-width': w, ...(op < 1 ? { 'stroke-opacity': op } : {}), 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, cls)
const fill = (d, c, cls = 'wm-k', o) => P(d, { fill: c, ...(o != null ? { 'fill-opacity': o } : {}) }, cls)
const q = (x, y) => `${f(x)} ${f(y)}`
const ell = (x, y, rx, ry = rx) => `M${q(x - rx, y)}A${f(rx)} ${f(ry)} 0 1 0 ${q(x + rx, y)}A${f(rx)} ${f(ry)} 0 1 0 ${q(x - rx, y)}Z`
// rounded rect, r a number or per-corner [tl, tr, br, bl]
function rr(x, y, w, h, r) {
  const [a, b, c, d] = Array.isArray(r) ? r : [r, r, r, r]
  const arc = (k, X, Y) => (k ? `A${f(k)} ${f(k)} 0 0 1 ${f(X)} ${f(Y)}` : '')
  return `M${f(x + a)} ${f(y)}H${f(x + w - b)}${arc(b, x + w, y + b)}V${f(y + h - c)}${arc(c, x + w - c, y + h)}H${f(x + d)}${arc(d, x, y + h - d)}V${f(y + a)}${arc(a, x + a, y)}Z`
}
// move an absolute path; wall() stacks moved copies into the solid's lower-right thickness
const mv = (d, dx, dy) => d.replace(/([MLCQSHVA])([^MLCQSHVAZ]*)/g, (m, c, s) => c + s.trim().split(/[\s,]+/).filter(Boolean).map(Number)
  .map((x, i) => c === 'H' ? x + dx : c === 'V' ? x + dy : c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx)).map(f).join(' '))
const wall = (d, dx = 0.35, dy = 0.65, n = 3) => Array.from({ length: n }, (_, i) => mv(d, dx * (i + 1) / n, dy * (i + 1) / n)).join('')
const ground = (cx, cy, rx) => [[1, 0.06], [0.8, 0.08], [0.6, 0.11]].map(([k, o]) => P(ell(cx, cy, f(rx * k), f(1.2 * k)), { fill: SH, 'fill-opacity': o }, 'wm-shadow'))
// face light from the upper left (0), a diagonal tone (1), a glossy sphere (2)
const GR = () => [
  ['radialGradient', { id: id(0), cx: 0.32, cy: 0.26, r: 0.9 }, [stop(0, SN, 0.55), stop(0.38, SN, 0.06), stop(0.68, SH, 0), stop(1, SH, 0.3)]],
  ['linearGradient', { id: id(1), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.34), stop(0.42, SN, 0), stop(0.62, SH, 0), stop(1, SH, 0.24)]],
  ['radialGradient', { id: id(2), cx: 0.36, cy: 0.32, r: 0.78 }, [stop(0, SN, 0.62), stop(0.3, SN, 0.12), stop(0.62, SH, 0), stop(1, SH, 0.38)]],
]
// a solid: thickness wall (colour + shade), the face, its light, a faint ink rim
const solid = (d, c, cls = 'wm-k', g = 0, dx = 0.35, dy = 0.65, rim = 0.14) => [P(wall(d, dx, dy), { fill: c }, cls), P(wall(d, dx, dy), { fill: SH, 'fill-opacity': 0.3 }, cls),
  P(d, { fill: c }, cls), P(d, { fill: u(g) }, cls), ...(rim ? [P(d, { fill: 'none', stroke: INK, 'stroke-width': 0.3, 'stroke-opacity': rim, 'stroke-linejoin': 'round' }, cls)] : [])]
// a thick rounded tube along a centre line: wall, body, light
const tube = (d, c, w, cls = 'wm-k', g = 1, dx = 0.3, dy = 0.55) => [S(mv(d, dx, dy), c, w, 1, cls), S(mv(d, dx, dy), SH, w, 0.3, cls), S(d, c, w, 1, cls), S(d, u(g), w, 1, cls)]
// a glossy ball: contact wall, body, sphere light, a specular dot
const ball = (x, y, r, c, cls = 'wm-k') => [fill(ell(x + r * 0.08, y + r * 0.14, r), c, cls), fill(ell(x + r * 0.08, y + r * 0.14, r), SH, cls, 0.32),
  fill(ell(x, y, r), c, cls), fill(ell(x, y, r), u(2), cls), fill(ell(x - r * 0.36, y - r * 0.4, r * 0.3, r * 0.2), SN, 'wm-shine', 0.8)]
// keep only the gradients the drawing uses
const fin = out => { const s = JSON.stringify(out.slice(1)); out[0][2] = out[0][2].filter(g => s.includes(`#${g[1].id})`)); return out }
const BRAIN = v('c1', '#F28AB0'), COG = v('c2', '#8A94A6'), RIM = v('edge', '#FFFFFF'), HOLE = v('ink', '#2B2F3A')
const L = 'M10.3 3.4C8.5 2.7 6.6 3.3 5.8 4.8C3.9 5 2.6 6.7 2.9 8.6C1.7 9.7 1.7 12.1 3 13.1C2.8 15.1 4.4 16.9 6.4 16.9C7.3 18.2 9.3 18.4 10.3 17.4Z'
const R = 'M11.7 3.4C13.5 2.7 15.4 3.3 16.2 4.8C18.1 5 19.4 6.7 19.1 8.6C20.3 9.7 20.3 12.1 19 13.1C19.2 15.1 17.6 16.9 15.6 16.9C14.7 18.2 12.7 18.4 11.7 17.4Z'
// an 8-tooth cog outline around (cx, cy)
function cog(cx, cy, ro, ri) {
  const pts = []
  for (let k = 0; k < 8; k++) {
    const a = k * Math.PI / 4
    for (const [da, r] of [[-0.3, ri], [-0.17, ro], [0.17, ro], [0.3, ri]]) pts.push([cx + Math.cos(a + da) * r, cy + Math.sin(a + da) * r])
  }
  return 'M' + pts.map(([x, y]) => q(x, y)).join('L') + 'Z'
}
export default function render() {
  const gear = cog(17.5, 16.5, 4.4, 3.3)
  return fin([
    ['defs', {}, GR()],
    ...ground(11.6, 21.6, 9.4),
    ...solid(L, BRAIN, 'wm-k', 0, 0.3, 0.6, 0.16),
    ...solid(R, BRAIN, 'wm-k', 0, 0.3, 0.6, 0.16),
    S('M5.6 8.2C7.2 7.9 8.4 8.8 8.6 10.2M4.4 12.4C6 12.2 7.4 13 7.8 14.6M8.4 4.8C9 5.5 9 6.3 8.6 6.9M16.4 8.2C14.8 7.9 13.6 8.8 13.4 10.2M13.6 4.8C13 5.5 13 6.3 13.4 6.9', SH, 0.9, 0.38, 'wm-a'),
    S('M5.6 7.7C7.1 7.4 8.4 8.2 8.7 9.6M4.4 11.9C5.9 11.7 7.3 12.4 7.8 13.9M16.4 7.7C14.9 7.4 13.6 8.2 13.3 9.6', SN, 0.45, 0.5, 'wm-a'),
    S('M4.6 7.1C4.6 5.9 5.6 5.2 6.6 5.3', SN, 0.6, 0.6, 'wm-shine'),
    P(gear, { fill: 'none', stroke: RIM, 'stroke-width': 1.6, 'stroke-linejoin': 'round' }, 'wm-s'),
    ...solid(gear + ell(17.5, 16.5, 1.3), COG, 'wm-s', 0, 0.3, 0.55, 0.22).map(n => (n[1]['fill-rule'] = 'evenodd', n)),
    fill(ell(17.5, 16.5, 2.3), SN, 'wm-s', 0.18),
    S(ell(17.5, 16.5, 1.55), HOLE, 0.5, 0.35, 'wm-s'),
  ])
}
