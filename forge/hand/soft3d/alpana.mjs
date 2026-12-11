// forge/hand/soft3d/alpana.mjs — an alpana medallion: a round terracotta-red disc with a soft rim, painted in white rice
// paste with a ring of eight lotus petals (each with a red inner petal), a ring of dots between and around them and a
// white-and-gold centre. Replaces the teal fluffy gear blob. Roles (rice-paste palette): paste c1, red ground c2,
// gold centre c3. Motion: the medallion wm-k (spins), the outer dot ring wm-a (twinkles).
const N = 'alpana'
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
const C1 = v('c1', '#FFFDF5'), C2 = v('c2', '#C62828'), C3 = v('c3', '#FFC107')
const CX = 12, CY = 11.4, R = 9.3
const pt = (r, deg) => { const t = deg * Math.PI / 180; return [CX + r * Math.cos(t), CY + r * Math.sin(t)] }
// a lotus petal from radius r0 to its pointed tip at r1, half width w
function petal(deg, r0, r1, w) {
  const t = deg * Math.PI / 180, a = [Math.cos(t), Math.sin(t)], n = [-a[1], a[0]]
  const p = (r, s) => [CX + a[0] * r + n[0] * s, CY + a[1] * r + n[1] * s], q = x => `${f(x[0])} ${f(x[1])}`
  const L = r1 - r0
  return `M${q(p(r0, 0))}C${q(p(r0 + L * 0.05, w * 1.1))} ${q(p(r0 + L * 0.62, w * 1.15))} ${q(p(r1, 0))}` +
    `C${q(p(r0 + L * 0.62, -w * 1.15))} ${q(p(r0 + L * 0.05, -w * 1.1))} ${q(p(r0, 0))}Z`
}
export default function render() {
  const out = [['defs', {}, [
    ['radialGradient', { id: id(0), cx: 0.34, cy: 0.28, r: 0.85 }, [stop(0, SN, 0.32), stop(0.4, SN, 0.04), stop(0.7, SH, 0), stop(1, SH, 0.32)]],
  ]], ...ground(12.3, 21.4, 8.8)]
  // the red disc with its thickness
  const DISC = ell(CX, CY, R)
  out.push(P(wall(DISC, 0.4, 0.6), { fill: C2 }, 'wm-k'), P(wall(DISC, 0.4, 0.6), { fill: SH, 'fill-opacity': 0.35 }, 'wm-k'))
  out.push(P(DISC, { fill: C2 }, 'wm-k'))
  // rice paste: a faint raised shadow under every stroke, then the white
  const paste = []
  paste.push(...Array.from({ length: 8 }, (_, i) => petal(i * 45 - 90, 2.5, 7.3, 1.55)).join(''))
  const PASTE = paste.join('')
  out.push(P(mv(PASTE, 0.12, 0.16), { fill: SH, 'fill-opacity': 0.3 }, 'wm-k'), P(PASTE, { fill: C1 }, 'wm-k'))
  // the inner petal in red inside each white petal
  out.push(P(Array.from({ length: 8 }, (_, i) => petal(i * 45 - 90, 3.6, 6.2, 0.62)).join(''), { fill: C2 }, 'wm-k'))
  // the paste ring around the edge
  out.push(P(ell(CX, CY, 8.35), { fill: 'none', stroke: SH, 'stroke-width': 0.6, 'stroke-opacity': 0.3 }, 'wm-k'))
  out.push(P(ell(CX, CY, 8.25), { fill: 'none', stroke: C1, 'stroke-width': 0.6 }, 'wm-k'))
  // dots between the petal tips
  const DOTS = Array.from({ length: 8 }, (_, i) => { const p = pt(6.4, i * 45 - 67.5); return ell(p[0], p[1], 0.62) }).join('')
  out.push(P(DOTS, { fill: C1 }, 'wm-a'))
  // the centre: paste ring and gold bindi
  out.push(P(ell(CX, CY, 2.05), { fill: C1 }, 'wm-k'))
  out.push(P(ell(CX, CY, 1.15), { fill: C3 }, 'wm-k'))
  // the disc's light, laid over the paint so it reads as one rounded tile
  out.push(P(DISC, { fill: u(0) }, 'wm-k'))
  out.push(S(`M${f(pt(8.9, 200)[0])} ${f(pt(8.9, 200)[1])}A8.9 8.9 0 0 1 ${f(pt(8.9, 250)[0])} ${f(pt(8.9, 250)[1])}`, SN, 0.7, { 'stroke-opacity': 0.55 }, 'wm-shine'))
  return out
}
