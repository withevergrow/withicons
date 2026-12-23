// forge/hand/soft3d/cassette-tape.mjs: a soft 3D audio cassette: a rounded orange shell with two screw dots, a cream label with a coloured stripe and a dark tape window in which brown tape is wound on two white reel hubs, and the trapezoid tape guide along the bottom edge; replaces an orange slab whose circles and trapezoid read as a face. Roles (cassette-tape palettes): shell c1, label c2, stripe accent, tape c4, hubs tint, window ink. Motion: reels + guide wm-a.
const N = 'cassette-tape'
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
const SHELL = v('c1', '#F28C28'), LABEL = v('c2', '#FFF1D6'), STRIPE = v('accent', '#E4572E'), TAPE = v('c4', '#7A4A2A'), HUB = v('tint', '#FFFFFF'), WIN = v('ink', '#2B1A0E')
const hub = (x, y) => {
  const teeth = [0, 60, 120, 180, 240, 300].map(a => { const t = a * Math.PI / 180; return ell(x + Math.cos(t) * 0.62, y + Math.sin(t) * 0.62, 0.2) }).join('')
  return [fill(ell(x, y, 1.05), HUB, 'wm-a'), fill(ell(x, y, 1.05), u(2), 'wm-a'), fill(teeth, WIN, 'wm-a', 0.75)]
}
export default function render() {
  const shell = rr(1.8, 4.2, 20.4, 15.6, 2.6), label = rr(3.6, 5.8, 16.8, 9.6, 1.6), win = rr(6.4, 9.2, 11.2, 4.4, 2.2)
  const guide = 'M6.2 19.8L7.6 16.4C7.75 16.05 8 15.9 8.4 15.9H15.6C16 15.9 16.25 16.05 16.4 16.4L17.8 19.8Z'
  return fin([
    ['defs', {}, GR()],
    ...ground(12, 21.6, 10),
    ...solid(shell, SHELL, 'wm-k', 0, 0.4, 0.8, 0.2),
    S('M3.2 16.6V6.8C3.2 5.8 3.8 5.4 4.8 5.4', SN, 0.5, 0.45, 'wm-shine'),
    fill(ell(3.6, 18, 0.45) + ell(20.4, 18, 0.45) + ell(3.6, 5.95, 0.4) + ell(20.4, 5.95, 0.4), SH, 'wm-k', 0.4),
    fill(mv(label, 0.15, 0.3), SH, 'wm-k', 0.25),
    fill(label, LABEL), fill(label, u(1)),
    fill(rr(3.6, 5.8, 16.8, 1.9, [1.6, 1.6, 0, 0]), STRIPE),
    S('M5.4 8.4H18.6', SH, 0.35, 0.18),
    fill(win, WIN, 'wm-a'), fill(win, u(0), 'wm-a'),
    fill(ell(9, 11.4, 2) + ell(15, 11.4, 1.45), TAPE, 'wm-a'), fill(ell(9, 11.4, 2) + ell(15, 11.4, 1.45), u(2), 'wm-a'),
    ...hub(9, 11.4), ...hub(15, 11.4),
    S('M7.6 10.1C8.3 9.7 9.4 9.7 10.2 10.1', SN, 0.35, 0.5, 'wm-shine'),
    ...solid(guide, SHELL, 'wm-a', 0, 0, -0.4, 0.2),
    fill(guide, SH, 'wm-a', 0.22),
    fill(ell(9.8, 17.9, 0.55) + ell(14.2, 17.9, 0.55), WIN, 'wm-a', 0.75),
    S('M8.6 16.7H15.4', SN, 0.4, 0.5, 'wm-shine'),
  ])
}
