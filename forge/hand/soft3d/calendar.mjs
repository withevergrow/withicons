// forge/hand/soft3d/calendar.mjs: an upright soft 3D desk calendar (white page with a wall, red header band, two dark binder rings) with quiet grey day dots and one raised amber "today" block, matching the calendar-* siblings; replaces a tilted, colourless slab. Roles (calendar palettes): header c1, page c2, today c4, rings ink. Motion: rings wm-a (nod at 12 5).
const N = 'calendar'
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
const HEAD = v('c1', '#E8463C'), PAGE = v('c2', '#F4F6F9'), RING = v('ink', '#3A404C'), DAY = v('c4', '#F5A524'), DOT = v('tint', '#C3CAD5')
const ring = x => rr(x, 2.4, 2, 4.6, 1)
export default function render() {
  const body = rr(3, 4.6, 18, 15.6, 2.5), top = rr(3, 4.6, 18, 4.2, [2.5, 2.5, 0, 0])
  const dots = []
  for (const y of [11.6, 14.8, 18]) for (const x of [6.6, 10.2, 13.8, 17.4]) if (!(x === 13.8 && y === 14.8)) dots.push(ell(x, y, 0.8))
  const today = rr(12, 13, 3.6, 3.6, 1)
  return fin([
    ['defs', {}, GR()],
    ...ground(12, 21.6, 9.8),
    fill(mv(body, 0.2, 0.9), PAGE), fill(mv(body, 0.2, 0.9), SH, 'wm-k', 0.36),
    fill(body, PAGE), fill(body, u(0)),
    fill(top, HEAD), fill(top, u(0)),
    S('M4 7.4C3.8 5.6 4.9 5 6.3 5H12', SN, 0.6, 0.6, 'wm-shine'),
    S('M3.4 8.8H20.6', SH, 0.5, 0.25),
    S('M3.5 10V18', SN, 0.5, 0.4, 'wm-shine'),
    fill(dots.join(''), DOT),
    fill(dots.join(''), SH, 'wm-k', 0.12),
    fill(mv(today, 0.25, 0.45), DAY), fill(mv(today, 0.25, 0.45), SH, 'wm-k', 0.35),
    fill(today, DAY), fill(today, u(0)),
    S('M12.8 15.6V14.4C12.8 14 13 13.8 13.4 13.8', SN, 0.45, 0.75, 'wm-shine'),
    fill(ring(6.4) + ring(15.6), SH, 'wm-a', 0.45),
    fill(ring(6.2) + ring(15.4), RING, 'wm-a'), fill(ring(6.2), u(0), 'wm-a'), fill(ring(15.4), u(0), 'wm-a'),
    S('M7.05 3.5V5.6M16.25 3.5V5.6', SN, 0.4, 0.5, 'wm-shine'),
  ])
}
