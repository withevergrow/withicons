// forge/hand/soft3d/snake.mjs — a green snake coiled in two stacked rings, its neck rising out of the top coil into a
// spade-shaped head with a yellow eye and a red forked tongue; dark bands run along the glossy tube of the body.
// Replaces the blue S that read as a letter. Roles (snake palettes): body c1, eye c2, tongue c3, bands c4, pupil ink.
// Motion: the whole snake wm-k (it sways from the coil base).
const N = 'snake'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF')
const id = n => `wg-soft3d-${N}-${n}`, u = n => `url(#${id(n)})`
const stop = (o, c, op) => ['stop', op == null ? { offset: o, 'stop-color': c } : { offset: o, 'stop-color': c, 'stop-opacity': op }]
const P = (d, a, cls) => ['path', { d, ...a, class: cls }]
const S = (d, stroke, w, extra, cls) => P(d, { fill: 'none', stroke, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', ...extra }, cls)
const q = (x, y) => `${f(x)} ${f(y)}`
const ell = (x, y, rx, ry = rx) => `M${q(x - rx, y)}A${f(rx)} ${f(ry)} 0 1 0 ${q(x + rx, y)}A${f(rx)} ${f(ry)} 0 1 0 ${q(x - rx, y)}Z`
// move an absolute path; wall() stacks moved copies into the solid's lower-right thickness
const mv = (d, dx, dy) => d.replace(/([MLCQSHVA])([^MLCQSHVAZ]*)/g, (m, c, s) => c + s.trim().split(/[\s,]+/).filter(Boolean).map(Number)
  .map((x, i) => c === 'H' ? x + dx : c === 'V' ? x + dy : c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx)).map(f).join(' '))
const wall = (d, dx = 0.45, dy = 0.55, n = 3) => Array.from({ length: n }, (_, i) => mv(d, dx * (i + 1) / n, dy * (i + 1) / n)).join('')
const ground = (cx, cy, rx) => [[1, 0.06], [0.8, 0.08], [0.6, 0.11]].map(([k, o]) => P(ell(cx, cy, f(rx * k), f(1.35 * k)), { fill: SH, 'fill-opacity': o }, 'wm-shadow'))
// face light from the upper left (0), a diagonal tone (1)
const GR = (...k) => [
  ['radialGradient', { id: id(0), cx: 0.32, cy: 0.26, r: 0.9 }, [stop(0, SN, 0.55), stop(0.38, SN, 0.06), stop(0.68, SH, 0), stop(1, SH, 0.3)]],
  ['linearGradient', { id: id(1), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.34), stop(0.42, SN, 0), stop(0.62, SH, 0), stop(1, SH, 0.24)]],
].filter((_, i) => !k.length || k.includes(i))
// a solid: thickness wall (colour + shade), the face, its light
const solid = (d, c, cls, g = 0, dx, dy, sh = 0.28) => [P(wall(d, dx, dy), { fill: c }, cls), P(wall(d, dx, dy), { fill: SH, 'fill-opacity': sh }, cls), P(d, { fill: c }, cls), P(d, { fill: u(g) }, cls)]
// a smooth closed curve through points (Catmull-Rom as cubics)
const smooth = pts => { const n = pts.length, g = i => pts[(i + n) % n]
  return `M${q(...pts[0])}` + pts.map((p, i) => { const a = g(i - 1), b = g(i + 1), c = g(i + 2)
    return `C${q(p[0] + (b[0] - a[0]) / 6, p[1] + (b[1] - a[1]) / 6)} ${q(b[0] - (c[0] - p[0]) / 6, b[1] - (c[1] - p[1]) / 6)} ${q(...b)}` }).join('') + 'Z' }
const C1 = v('c1', '#4CAF50'), C2 = v('c2', '#C5E86C'), C3 = v('c3', '#E5322D'), C4 = v('c4', '#2E7D32'), INK = v('ink', '#0E2410')
const W = 3.1
// a glossy tube along a stroke: shaded thickness, body, bands, a lit spine
const tube = (out, d, bands = true) => {
  out.push(S(mv(d, 0.3, 0.45), C1, W, {}, 'wm-k'), S(mv(d, 0.3, 0.45), SH, W, { 'stroke-opacity': 0.34 }, 'wm-k'))
  out.push(S(d, C1, W, {}, 'wm-k'))
  if (bands) out.push(S(d, C4, W - 0.2, { 'stroke-dasharray': '0.8 1.9', 'stroke-linecap': 'butt', 'stroke-opacity': 0.75 }, 'wm-k'))
  out.push(S(mv(d, -0.35, -0.65), SN, 0.7, { 'stroke-opacity': 0.5 }, 'wm-shine'))
}
// an ellipse split in its back (upper) and front (lower) halves
const half = (cx, cy, rx, ry, top) => `M${q(cx - rx, cy)}A${f(rx)} ${f(ry)} 0 0 ${top ? 1 : 0} ${q(cx + rx, cy)}`
export default function render() {
  const out = [['defs', {}, GR(0)], ...ground(12, 20.6, 9.6)]
  // bottom coil, then the top coil's back half
  tube(out, half(11.6, 17.4, 7.4, 2.5, true)), tube(out, half(11.6, 17.4, 7.4, 2.5, false))
  tube(out, half(11.6, 14.6, 5, 1.8, true))
  // the neck rises from inside the top coil in a soft S
  tube(out, 'M10.2 14.4C9.4 12.2 7.8 11.4 7.8 9.2C7.8 6.6 10.6 5.2 13.4 5.6')
  tube(out, half(11.6, 14.6, 5, 1.8, false))
  // head: a spade pointing right, its own light
  const HEAD = 'M12.4 5.5C12.4 4.1 14 3.3 15.8 3.3C17.8 3.3 19.4 4.4 20 5.6C19.4 6.8 17.8 7.8 15.8 7.8C14 7.8 12.4 6.9 12.4 5.5Z'
  out.push(...solid(HEAD, C1, 'wm-k', 0, 0.3, 0.45, 0.34))
  // forked tongue
  out.push(S('M19.7 5.9L21.2 6.1L22.3 5.3M21.2 6.1L22.2 7.1', C3, 0.55, {}, 'wm-k'))
  // eye: yellow iris, slit pupil, a catch-light
  out.push(P(ell(16.4, 4.9, 0.85, 0.8), { fill: C2 }, 'wm-k'), P(ell(16.5, 4.9, 0.26, 0.62), { fill: INK }, 'wm-k'))
  out.push(P(ell(16.2, 4.55, 0.2), { fill: SN, 'fill-opacity': 0.9 }, 'wm-shine'))
  out.push(P(ell(19.3, 5.3, 0.15), { fill: INK, 'fill-opacity': 0.7 }, 'wm-k'))
  out.push(S('M13.4 4.6C14 3.9 15 3.7 16 3.7', SN, 0.5, { 'stroke-opacity': 0.75 }, 'wm-shine'))
  return out
}
