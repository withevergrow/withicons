// forge/hand/soft3d/shrimp.mjs — a cooked shrimp curled into one continuous C: a tapering glossy shell with ring segment
// lines and a pale belly band, a round head with a black eye at the top, two long antennae, little legs on the inside
// curve and a fanned tail. Replaces the fragmented orange/blue tangle. Roles (shrimp palettes): shell c1, belly c4,
// segment lines c3, tail c2. Motion: whole shrimp wm-k.
const N = 'shrimp'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF')
const id = n => `wg-soft3d-${N}-${n}`, u = n => `url(#${id(n)})`
const stop = (o, c, op) => ['stop', op == null ? { offset: o, 'stop-color': c } : { offset: o, 'stop-color': c, 'stop-opacity': op }]
const P = (d, a, cls) => ['path', { d, ...a, class: cls }]
const S = (d, stroke, w, extra, cls) => P(d, { fill: 'none', stroke, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', ...extra }, cls)
const q = (x, y) => `${f(x)} ${f(y)}`
const ell = (x, y, rx, ry = rx) => `M${q(x - rx, y)}A${f(rx)} ${f(ry)} 0 1 0 ${q(x + rx, y)}A${f(rx)} ${f(ry)} 0 1 0 ${q(x - rx, y)}Z`
// an ellipse turned by deg (baked: an arc with an x-axis rotation, no transform)
const rell = (x, y, rx, ry, deg) => { const t = deg * Math.PI / 180, c = Math.cos(t) * rx, s = Math.sin(t) * rx
  return `M${q(x - c, y - s)}A${f(rx)} ${f(ry)} ${f(deg)} 1 0 ${q(x + c, y + s)}A${f(rx)} ${f(ry)} ${f(deg)} 1 0 ${q(x - c, y - s)}Z` }
// move an absolute path; wall() stacks moved copies into the solid's lower-right thickness
const mv = (d, dx, dy) => d.replace(/([MLCQSHVA])([^MLCQSHVAZ]*)/g, (m, c, s) => c + s.trim().split(/[\s,]+/).filter(Boolean).map(Number)
  .map((x, i) => c === 'H' ? x + dx : c === 'V' ? x + dy : c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx)).map(f).join(' '))
const wall = (d, dx = 0.45, dy = 0.55, n = 3) => Array.from({ length: n }, (_, i) => mv(d, dx * (i + 1) / n, dy * (i + 1) / n)).join('')
const ground = (cx, cy, rx) => [[1, 0.06], [0.8, 0.08], [0.6, 0.11]].map(([k, o]) => P(ell(cx, cy, f(rx * k), f(1.2 * k)), { fill: SH, 'fill-opacity': o }, 'wm-shadow'))
// face light from the upper left (0), a diagonal tone (1)
const GR = () => [
  ['radialGradient', { id: id(0), cx: 0.32, cy: 0.26, r: 0.9 }, [stop(0, SN, 0.55), stop(0.38, SN, 0.06), stop(0.68, SH, 0), stop(1, SH, 0.3)]],
  ['linearGradient', { id: id(1), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.34), stop(0.42, SN, 0), stop(0.62, SH, 0), stop(1, SH, 0.24)]],
]
// a solid: thickness wall (colour + shade), the face, its light
const solid = (d, c, cls, g = 0, dx, dy, sh = 0.28) => [P(wall(d, dx, dy), { fill: c }, cls), P(wall(d, dx, dy), { fill: SH, 'fill-opacity': sh }, cls), P(d, { fill: c }, cls), P(d, { fill: u(g) }, cls)]
// a thick rounded tube along a (curved) path: wall, body, light
const tube = (d, c, w, cls, g = 1, dx = 0.35, dy = 0.45, sh = 0.3) => [S(mv(d, dx, dy), c, w, {}, cls), S(mv(d, dx, dy), SH, w, { 'stroke-opacity': sh }, cls), S(d, c, w, {}, cls), S(d, u(g), w, {}, cls)]
const C1 = v('c1', '#F2784B'), C2 = v('c2', '#FFB38A'), C3 = v('c3', '#D9442F'), C4 = v('c4', '#FFE1CF'), INK = v('ink', '#3A1408')
const CX = 11.6, CY = 12.2, R = 5.9, A0 = -32, A1 = -285
const rad = a => a * Math.PI / 180
const half = t => 3.1 - 2 * t
const at = (a, r) => [CX + r * Math.cos(rad(a)), CY + r * Math.sin(rad(a))]
export default function render() {
  const n = 28, outer = [], inner = []
  for (let i = 0; i <= n; i++) { const t = i / n, a = A0 + (A1 - A0) * t; outer.push(at(a, R + half(t))); inner.push(at(a, R - half(t))) }
  const [tx, ty] = at(A1, R), [ex, ey] = at(A0, R)
  const BODY = 'M' + outer.map(p => q(...p)).join('L') + `A${f(half(1))} ${f(half(1))} 0 0 0 ${q(...inner[n])}L` + inner.reverse().map(p => q(...p)).join('L') + 'Z'
  const out = [['defs', {}, GR()], ...ground(12, 21.7, 8.4)]
  // antennae behind the head
  out.push(S(`M${q(ex + 1.4, ey + 1.6)}C19.8 11.4 22 12.6 22.2 16.4`, C3, 0.6, {}, 'wm-k'))
  out.push(S(`M${q(ex + 1.6, ey - 0.6)}C20.4 5.8 21.6 4 21 1.8`, C3, 0.6, {}, 'wm-k'))
  // tail fan, pointing out of the tail end
  const TAIL = `M${q(tx - 0.4, ty - 0.6)}L19.2 15.2C19.8 15.6 19.9 16.4 19.4 16.9L18.6 17.4L19.5 18.6C19.7 19.3 19.2 19.9 18.5 19.8L${q(tx - 0.2, ty + 1)}Z`
  out.push(...solid(TAIL, C2, 'wm-k', 1, 0.3, 0.4))
  out.push(S(`M${q(tx + 0.6, ty)}L18.6 16.2M${q(tx + 0.6, ty + 0.4)}L18.4 18.8`, C3, 0.4, { 'stroke-opacity': 0.5 }, 'wm-k'))
  // little legs on the inside of the curve
  let legs = ''
  for (const a of [-110, -140, -170, -200, -230]) { const t = (a - A0) / (A1 - A0), [x0, y0] = at(a, R - half(t) + 0.4), [x1, y1] = at(a + 12, R - half(t) - 1.2); legs += `M${q(x0, y0)}L${q(x1, y1)}` }
  out.push(S(legs, C3, 0.7, {}, 'wm-k'))
  // the shell
  out.push(...solid(BODY, C1, 'wm-k', 0, 0.4, 0.5))
  // belly band along the inside, then segment rings
  let belly = ''
  for (let i = 3; i <= n - 2; i++) { const t = i / n, p = at(A0 + (A1 - A0) * t, R - half(t) + 0.75); belly += (belly ? 'L' : 'M') + q(...p) }
  out.push(S(belly, C4, 0.9, { 'stroke-opacity': 0.8 }, 'wm-k'))
  let rings = ''
  for (const t of [0.2, 0.34, 0.48, 0.62, 0.76, 0.88]) { const a = A0 + (A1 - A0) * t, o = at(a + 4, R + half(t) - 0.2), m = at(a, R), i = at(a + 4, R - half(t) + 0.3)
    rings += `M${q(...o)}Q${q(...m)} ${q(...i)}` }
  out.push(S(rings, C3, 0.5, { 'stroke-opacity': 0.55 }, 'wm-k'))
  // head: a rounder cap at the start with an eye and a little nose spike
  out.push(...solid(ell(ex + 0.3, ey + 0.2, 3.1, 2.9), C1, 'wm-k', 0, 0.35, 0.45))
  out.push(S(`M${q(ex + 3, ey + 1.4)}L${q(ex + 4.2, ey + 2.2)}`, C1, 0.9, {}, 'wm-k'))
  out.push(P(ell(ex + 1.1, ey - 0.4, 0.85, 0.95), { fill: INK }, 'wm-k'), P(ell(ex + 1.35, ey - 0.7, 0.3), { fill: SN }, 'wm-shine'))
  // studio highlight on the back of the curl
  out.push(S('M4.8 13.4C4.4 10.4 5.6 7.6 8.2 6', SN, 0.7, { 'stroke-opacity': 0.6 }, 'wm-shine'))
  return out
}
