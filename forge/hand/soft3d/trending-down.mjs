// forge/hand/soft3d/trending-down.mjs — a thick coral red 3D ribbon arrow that falls, lifts and falls to its arrowhead.
// One zigzag ribbon of even width with a solid, crisp arrowhead, extruded straight down: wall, lit rim, face. The head's face
// is flush with the ribbon's, so the two read as one piece. Mirror twin of trending-up. Roles: arrow c1. Motion: head wm-a.
const N = 'trending-down'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF')
const id = n => `wg-soft3d-${N}-${n}`, u = n => `url(#${id(n)})`
const stop = (o, c, op) => ['stop', op == null ? { offset: o, 'stop-color': c } : { offset: o, 'stop-color': c, 'stop-opacity': op }]
const lin = (n, x1, y1, x2, y2, ...s) => ['linearGradient', { id: id(n), gradientUnits: 'userSpaceOnUse', x1: f(x1), y1: f(y1), x2: f(x2), y2: f(y2) }, s.map(a => stop(...a))]
const rad = (n, cx, cy, r, ...s) => ['radialGradient', { id: id(n), gradientUnits: 'userSpaceOnUse', cx, cy, r }, s.map(a => stop(...a))]
const F = (d, fill, o = 1, cls = 'wm-k') => ['path', { d, fill, ...(o < 1 ? { 'fill-opacity': o } : {}), class: cls }]
const S = (d, stroke, w, o = 1, cls = 'wm-k') => ['path', { d, fill: 'none', stroke, 'stroke-width': w, ...(o < 1 ? { 'stroke-opacity': o } : {}), 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: cls }]
const ell = (x, y, rx, ry = rx) => `M${f(x - rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 1 ${f(x + rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 1 ${f(x - rx)} ${f(y)}Z`
// a soft contact shadow: gradient 9
const GS = () => ['radialGradient', { id: id(9), cx: 0.5, cy: 0.5, r: 0.5 }, [stop(0, SH, 0.34), stop(0.45, SH, 0.2), stop(1, SH, 0)]]
const ground = (cx, cy, rx, ry = 1.7) => [F(ell(cx, cy, rx, ry), u(9), 1, 'wm-shadow')]
// move an absolute path; wall() stacks close copies into one path: the solid's even thickness, no gaps
const mv = (d, dx, dy) => d.replace(/([MLCQA])([^MLCQAZ]*)/g, (m, c, s) => c + s.trim().split(/[\s,]+/).map(Number)
  .map((x, i) => c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx)).map(f).join(' '))
const wall = (d, dx, dy, n = 5) => Array.from({ length: n + 1 }, (_, i) => mv(d, dx * i / n, dy * i / n)).join('')
// a polygon [[x, y, r]...] with true round corners; inset(p, d) moves every edge in by d (clockwise on screen)
const rp = p => p.map(([x, y, r], i) => {
  const [ax, ay] = p.at(i - 1), [bx, by] = p[(i + 1) % p.length], la = Math.hypot(ax - x, ay - y), lb = Math.hypot(bx - x, by - y)
  const px = (ax - x) / la, py = (ay - y) / la, qx = (bx - x) / lb, qy = (by - y) / lb
  const t = r / Math.tan(Math.acos(px * qx + py * qy) / 2)
  return `${i ? 'L' : 'M'}${f(x + px * t)} ${f(y + py * t)}A${f(r)} ${f(r)} 0 0 ${px * qy - py * qx < 0 ? 1 : 0} ${f(x + qx * t)} ${f(y + qy * t)}`
}).join('') + 'Z'
const inset = (p, d, k = 0.7) => p.map(([x, y, r], i) => {
  const [ax, ay] = p.at(i - 1), [bx, by] = p[(i + 1) % p.length], la = Math.hypot(x - ax, y - ay), lb = Math.hypot(bx - x, by - y)
  const n1 = [-(y - ay) / la, (x - ax) / la], n2 = [-(by - y) / lb, (bx - x) / lb], c = 1 + n1[0] * n2[0] + n1[1] * n2[1]
  return [x + d * (n1[0] + n2[0]) / c, y + d * (n1[1] + n2[1]) / c, Math.max(0.1, r - d * k)]
})
const C1 = v('c1', '#F04A4A')
const DK = v('shadow', '#6E0B1C') // the shade on the arrow itself
const at = p => p.map(([x, y, r]) => [x, 21 - y, r]).reverse()
const RIBBON = at([[1.8, 14.8, 0.8], [8.9, 7.7, 0.55], [12.7, 11.5, 0.2], [18.2, 6, 0.1], [20.4, 8.2, 0.1], [12.7, 15.9, 0.55], [8.9, 12.1, 0.2], [4, 17, 0.8]])
const HEAD = at([[13.2, 4, 0.7], [22.4, 4, 0.8], [22.4, 13.2, 0.7]])
export default function render() {
  const out = [['defs', {}, [
    lin(0, 6, 3, 16, 19, [0, SN, 0.32], [0.3, SN, 0.12], [0.55, SN, 0], [0.55, DK, 0], [0.75, DK, 0.07], [1, DK, 0.26]), GS(),
    lin(1, 0, 5, 0, 19, [0, DK, 0.5], [1, DK, 0.74]),
  ]], ...ground(12, 21, 10.4, 1.8)]
  const parts = [[RIBBON, 'wm-k'], [HEAD, 'wm-a']]
  // thickness
  for (const [p, c] of parts) { const w = wall(rp(p), 0.35, 1.35, 8); out.push(F(w, C1, 1, c), F(w, u(1), 1, c)) }
  // the lit rim: widest on the edges that face the light, nothing on the far side
  for (const [p, c] of parts) out.push(F(rp(p), C1, 1, c), F(rp(p), SN, 0.5, c))
  // the face
  for (const [p, c] of parts) { const d = mv(rp(inset(p, 0.2)), 0.14, 0.14); out.push(F(d, C1, 1, c), F(d, u(0), 1, c)) }
  // one soft gloss along the lit edges
  out.push(S('M4.2 5.6L8.3 9.7', SN, 0.6, 0.6, 'wm-shine'), S('M13.3 7.4L15.8 9.9', SN, 0.6, 0.6, 'wm-shine'))
  return out
}
