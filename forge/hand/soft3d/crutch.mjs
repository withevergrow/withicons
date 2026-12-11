// forge/hand/soft3d/crutch.mjs — a forearm crutch standing upright: a blue arm cuff open at the top, a short angled
// upper tube, a chunky black hand grip sticking out to the right, a long tapering aluminium shaft with adjustment holes
// and a wide rubber foot. Replaces the narrow teal hook that read as a faucet. Roles (crutch palettes): tube c1,
// rubber c2, holes c3, cuff c4. Motion: the crutch wm-k (rocks on its foot).
const N = 'crutch'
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
const C1 = v('c1', '#B8BEC6'), C2 = v('c2', '#2B2D31'), C3 = v('c3', '#6B7078'), C4 = v('c4', '#3A7BD5')
// a metal tube along a stroke: shaded thickness, body, rim, lit edge
const tube = (out, d, c, w, rim = true) => {
  out.push(S(mv(d, 0.3, 0.4), c, w, {}, 'wm-k'), S(mv(d, 0.3, 0.4), SH, w, { 'stroke-opacity': 0.35 }, 'wm-k'))
  if (rim) out.push(S(d, SH, w + 0.5, { 'stroke-opacity': 0.3 }, 'wm-k'))
  out.push(S(d, c, w, {}, 'wm-k'))
}
export default function render() {
  const out = [['defs', {}, GR(0)], ...ground(11.8, 22, 4.4)]
  // the long shaft, tapering to the foot
  const SH1 = 'M10.5 9.4H12.5L12.2 19.4H10.8Z'
  out.push(P(wall(SH1, 0.3, 0.4), { fill: C1 }, 'wm-k'), P(wall(SH1, 0.3, 0.4), { fill: SH, 'fill-opacity': 0.35 }, 'wm-k'))
  out.push(P(SH1, { fill: C1 }, 'wm-k'), P(SH1, { fill: 'none', stroke: SH, 'stroke-width': 0.4, 'stroke-opacity': 0.3 }, 'wm-k'))
  out.push(S('M11 10.6L11.15 18.8', SN, 0.5, { 'stroke-opacity': 0.8 }, 'wm-shine'))
  out.push(P([13.4, 15, 16.6].map(y => ell(11.5, y, 0.3)).join(''), { fill: C3 }, 'wm-k'))
  // rubber foot
  const FOOT = 'M9.9 19.6C9.9 19.2 10.2 18.9 10.6 18.9H12.4C12.8 18.9 13.1 19.2 13.1 19.6V21.2C13.1 21.6 12.8 21.9 12.4 21.9H10.6C10.2 21.9 9.9 21.6 9.9 21.2Z'
  out.push(...solid(FOOT, C2, 'wm-k', 0, 0.3, 0.4, 0.2), P(FOOT, { fill: 'none', stroke: SN, 'stroke-width': 0.35, 'stroke-opacity': 0.3 }, 'wm-shine'))
  // upper tube up to the cuff
  tube(out, 'M11.5 10.2L9.4 5.2', C1, 1.9)
  out.push(S('M10.75 9.2L9.2 5.6', SN, 0.45, { 'stroke-opacity': 0.75 }, 'wm-shine'))
  // the cuff: an open U the forearm rests in
  const CUFF = 'M6.9 1.9C6.9 4 8 5.4 9.6 5.4C11.2 5.4 12.3 4 12.3 1.9'
  tube(out, CUFF, C4, 1.8)
  out.push(S('M7.3 3.2C7.6 4.2 8.4 4.8 9.3 4.9', SN, 0.45, { 'stroke-opacity': 0.7 }, 'wm-shine'))
  // the hand grip
  const GRIP = 'M11 8.6H15.8C16.6 8.6 17.2 9.2 17.2 10C17.2 10.8 16.6 11.4 15.8 11.4H11Z'
  out.push(...solid(GRIP, C2, 'wm-k', 0, 0.3, 0.45, 0.2), P(GRIP, { fill: 'none', stroke: SN, 'stroke-width': 0.35, 'stroke-opacity': 0.3 }, 'wm-shine'))
  out.push(S('M12.2 9.3H15.8', SN, 0.5, { 'stroke-opacity': 0.45 }, 'wm-shine'))
  return out
}
