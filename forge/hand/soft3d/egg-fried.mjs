// forge/hand/soft3d/egg-fried.mjs — a sunny-side-up egg from three-quarter above: an irregular wavy white with a little
// thickness and a crisp golden edge, and a big glossy yolk dome in the middle with a bright studio highlight.
// Replaces the white ring that read as a roll of tape. Roles (egg palettes): white c1, yolk c2, crisp edge c3,
// deep yolk c4. Motion: the white wm-k (jelly), the yolk wm-a (pulses around its centre).
const N = 'egg-fried'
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
const C1 = v('c1', '#FFFDF5'), C2 = v('c2', '#FFB703'), C3 = v('c3', '#F4E3C1'), C4 = v('c4', '#E07A00')
// the white: a wobbly blob
const WHITE = smooth([[3.2, 12.4], [4.4, 8.6], [7.8, 6.6], [11.4, 5.4], [15.6, 6], [19.6, 7.4], [21.2, 10.8], [20.4, 14.6], [17.8, 17.6], [13.6, 18.4], [9.4, 18.6], [5.4, 17.2]])
export default function render() {
  const out = [['defs', {}, [...GR(1),
    ['radialGradient', { id: id(2), cx: 0.36, cy: 0.3, r: 0.75 }, [stop(0, SN, 0.6), stop(0.3, SN, 0.08), stop(0.7, C4, 0.1), stop(1, C4, 0.7)]],
  ]], ...ground(12.4, 20.4, 9.4)]
  // the white: crisp edge thickness, the face, a soft rim so it holds on white
  out.push(P(wall(WHITE, 0.35, 0.8), { fill: C3 }, 'wm-k'), P(wall(WHITE, 0.35, 0.8), { fill: SH, 'fill-opacity': 0.14 }, 'wm-k'))
  out.push(P(WHITE, { fill: C1 }, 'wm-k'), P(WHITE, { fill: u(1) }, 'wm-k'))
  out.push(P(WHITE, { fill: 'none', stroke: C3, 'stroke-width': 0.6 }, 'wm-k'))
  out.push(S('M5 11.4C5.6 9.2 7.6 7.8 10.2 7', SN, 0.7, { 'stroke-opacity': 0.9 }, 'wm-shine'))
  // the yolk dome: its shadow on the white, the dome, the shine
  out.push(P(ell(12, 12.9, 4.6, 4), { fill: SH, 'fill-opacity': 0.12 }, 'wm-a'))
  out.push(P(ell(11.4, 12, 4.4, 4), { fill: C2 }, 'wm-a'), P(ell(11.4, 12, 4.4, 4), { fill: u(2) }, 'wm-a'))
  out.push(P(ell(9.9, 10.5, 1.5, 0.95), { fill: SN, 'fill-opacity': 0.85 }, 'wm-shine'))
  out.push(S('M13.4 15.1C14.4 14.6 15.1 13.7 15.3 12.6', SN, 0.4, { 'stroke-opacity': 0.4 }, 'wm-shine'))
  return out
}
