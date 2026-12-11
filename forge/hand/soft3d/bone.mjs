// forge/hand/soft3d/bone.mjs — a classic dog-treat bone lying on the diagonal: a slim shaft between four distinct round
// knuckle lobes, in soft ivory with studio light from the upper left. Replaces the blue lumpy peanut.
// Roles (ivory-bone palette): bone c1, the shade between the knuckles c2. Motion: the whole bone wm-k (rocks, wiggles).
const N = 'bone'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF')
const id = n => `wg-soft3d-${N}-${n}`, u = n => `url(#${id(n)})`
const stop = (o, c, op) => ['stop', op == null ? { offset: o, 'stop-color': c } : { offset: o, 'stop-color': c, 'stop-opacity': op }]
const P = (d, a, cls) => ['path', { d, ...a, class: cls }]
const S = (d, stroke, w, extra, cls) => P(d, { fill: 'none', stroke, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', ...extra }, cls)
const ell = (x, y, rx, ry = rx) => `M${f(x - rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x + rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x - rx)} ${f(y)}Z`
// a polygon (points), wound like ell() so overlapping pieces in one d union under nonzero
const poly = pts => { const a = pts.reduce((s, p, i) => { const q = pts[(i + 1) % pts.length]; return s + p[0] * q[1] - q[0] * p[1] }, 0)
  const q = a > 0 ? [...pts].reverse() : pts; return 'M' + q.map(p => `${f(p[0])} ${f(p[1])}`).join('L') + 'Z' }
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
const solid = (d, c, cls, g = 0, dx, dy) => [P(wall(d, dx, dy), { fill: c }, cls), P(wall(d, dx, dy), { fill: SH, 'fill-opacity': 0.28 }, cls), P(d, { fill: c }, cls), P(d, { fill: u(g) }, cls)]
const C1 = v('c1', '#F2E8D5'), C2 = v('c2', '#D9C7A5')
// local frame: x along the bone, y across it; turned to rise from the lower left to the upper right
const O = [12, 11.6], T = -40 * Math.PI / 180, ax = [Math.cos(T), Math.sin(T)], nx = [-ax[1], ax[0]]
const at = (x, y) => [O[0] + ax[0] * x + nx[0] * y, O[1] + ax[1] * x + nx[1] * y]
const KX = 6.3, KY = 1.95, KR = 2.45, HW = 1.5
const knobs = [[-KX, -KY], [-KX, KY], [KX, -KY], [KX, KY]].map(([x, y]) => at(x, y))
const BONE = poly([at(-KX, -HW), at(KX, -HW), at(KX, HW), at(-KX, HW)]) + knobs.map(([x, y]) => ell(x, y, KR)).join('')
export default function render() {
  const out = [['defs', {}, GR(0)], ...ground(12.4, 21.3, 8.2)]
  out.push(...solid(BONE, C1, 'wm-k', 0, 0.5, 0.6))
  // soft shade in the notch between each pair of knuckles
  for (const s of [-1, 1]) {
    const a = at(s * (KX + 0.9), 0), b = at(s * (KX + 1.9), 0)
    out.push(S(`M${f(a[0])} ${f(a[1])}L${f(b[0])} ${f(b[1])}`, C2, 0.9, { 'stroke-opacity': 0.9 }, 'wm-k'))
  }
  // the shaft's underside shade and the lit top edge
  const s0 = at(-KX + 2.2, HW - 0.45), s1 = at(KX - 2.2, HW - 0.45)
  out.push(S(`M${f(s0[0])} ${f(s0[1])}L${f(s1[0])} ${f(s1[1])}`, C2, 0.7, { 'stroke-opacity': 0.8 }, 'wm-k'))
  const h0 = at(-KX + 2.3, -HW + 0.5), h1 = at(KX - 2.3, -HW + 0.5)
  out.push(S(`M${f(h0[0])} ${f(h0[1])}L${f(h1[0])} ${f(h1[1])}`, SN, 0.6, { 'stroke-opacity': 0.8 }, 'wm-shine'))
  // a highlight on each upper knuckle
  for (const [x, y] of [[-KX, -KY], [KX, -KY], [-KX, KY]]) {
    const c = at(x, y), p = at(x - 0.9, y - 0.9)
    out.push(P(ell(f(p[0] + (c[0] - p[0]) * 0.2), f(p[1] + (c[1] - p[1]) * 0.2), 0.55), { fill: SN, 'fill-opacity': 0.85 }, 'wm-shine'))
  }
  return out
}
