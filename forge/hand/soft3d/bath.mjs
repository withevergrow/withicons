// forge/hand/soft3d/bath.mjs: a chunky soft 3D bathtub: a thick white rolled rim around a flat sheet of blue water, a deep white tub body, a gold tap arching over the left end and two stubby gold feet; replaces a thin rim with a tiny faucet and merging feet. Roles (bath palettes): tub c1, water c2, tap + feet c3. Motion: the water wm-a.
const N = 'bath'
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
const TUB = v('c1', '#F4F2EE'), WATER = v('c2', '#5EB6E8'), GOLD = v('c3', '#D9A93E')
export default function render() {
  const bodyD = 'M2.8 11.4H21.2V13C21.2 16.4 18.8 18.8 15.4 18.8H8.6C5.2 18.8 2.8 16.4 2.8 13Z'
  const rim = rr(1.6, 9.1, 20.8, 4, 2), water = rr(3.1, 9.8, 17.8, 2.5, 1.25)
  return fin([
    ['defs', {}, GR()],
    ...ground(12, 21.6, 9.4),
    ...solid(rr(5.4, 16.6, 2.8, 4.2, [0.6, 0.6, 1.4, 1.4]), GOLD, 'wm-k', 0, 0.25, 0.4),
    ...solid(rr(15.8, 16.6, 2.8, 4.2, [0.6, 0.6, 1.4, 1.4]), GOLD, 'wm-k', 0, 0.25, 0.4),
    ...solid(bodyD, TUB, 'wm-k', 0, 0.3, 0.7, 0.2),
    S('M4.6 13.4C4.8 15.4 6.2 16.8 8.2 17.1', SN, 0.6, 0.7, 'wm-shine'),
    ...tube('M4.6 10V5.6C4.6 4.2 5.4 3.4 6.8 3.4C8.2 3.4 9 4.2 9 5.6V6.4', GOLD, 1.6),
    ...solid(rim, TUB, 'wm-k', 0, 0.25, 0.5, 0.22),
    fill(water, WATER, 'wm-a'), fill(water, SH, 'wm-a', 0.22), fill(rr(3.1, 10.3, 17.8, 2, 1), WATER, 'wm-a'), fill(rr(3.1, 10.3, 17.8, 2, 1), u(1), 'wm-a'),
    S('M6.2 11H12', SN, 0.4, 0.65, 'wm-shine'),
    ...solid(rr(3.4, 9.3, 2.6, 0.9, 0.45), GOLD, 'wm-k', 0, 0.1, 0.25, 0),
    S('M5.2 3.9C5.6 3.6 6.1 3.6 6.6 3.7', SN, 0.4, 0.7, 'wm-shine'),
  ])
}
