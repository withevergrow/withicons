// forge/hand/soft3d/rangoli-pattern.mjs — a rangoli rosette on a round tile: eight broad pink petals, eight gold petals
// between them, a gold centre with a pink heart and a ring of gold dots around the edge, on a deep purple disc.
// Replaces the busy ring of beads that read as a chain or a sticker. Three colours, few large shapes.
// Roles (rangoli palettes): big petals c1, gold c2, disc c3. Motion: the tile wm-k (spins), the dot ring wm-a (twinkles).
const N = 'rangoli-pattern'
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
const ground = (cx, cy, rx) => [[1, 0.06], [0.8, 0.08], [0.6, 0.11]].map(([k, o]) => P(ell(cx, cy, f(rx * k), f(1.35 * k)), { fill: SH, 'fill-opacity': o }, 'wm-shadow'))
// face light from the upper left (0), a diagonal tone (1)
const GR = () => [
  ['radialGradient', { id: id(0), cx: 0.32, cy: 0.26, r: 0.9 }, [stop(0, SN, 0.55), stop(0.38, SN, 0.06), stop(0.68, SH, 0), stop(1, SH, 0.3)]],
  ['linearGradient', { id: id(1), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.34), stop(0.42, SN, 0), stop(0.62, SH, 0), stop(1, SH, 0.24)]],
]
// a solid: thickness wall (colour + shade), the face, its light
const solid = (d, c, cls, g = 0, dx, dy, sh = 0.28) => [P(wall(d, dx, dy), { fill: c }, cls), P(wall(d, dx, dy), { fill: SH, 'fill-opacity': sh }, cls), P(d, { fill: c }, cls), P(d, { fill: u(g) }, cls)]
const pol = (cx, cy, r, deg) => { const t = deg * Math.PI / 180; return [cx + r * Math.cos(t), cy + r * Math.sin(t)] }
const C1 = v('c1', '#E91E63'), C2 = v('c2', '#FFC107'), C3 = v('c3', '#7B1FA2')
const CX = 12, CY = 11.4, R = 9.4
// a petal from radius r0 to its tip at r1, half width w, pointing at deg
function petal(deg, r0, r1, w) {
  const t = deg * Math.PI / 180, a = [Math.cos(t), Math.sin(t)], n = [-a[1], a[0]], Lr = r1 - r0
  const p = (r, s) => q(CX + a[0] * r + n[0] * s, CY + a[1] * r + n[1] * s)
  return `M${p(r0, 0)}C${p(r0 + Lr * 0.05, w * 1.1)} ${p(r0 + Lr * 0.6, w * 1.2)} ${p(r1, 0)}C${p(r0 + Lr * 0.6, -w * 1.2)} ${p(r0 + Lr * 0.05, -w * 1.1)} ${p(r0, 0)}Z`
}
export default function render() {
  const out = [['defs', {}, [
    ['radialGradient', { id: id(0), cx: 0.34, cy: 0.28, r: 0.85 }, [stop(0, SN, 0.3), stop(0.4, SN, 0.04), stop(0.7, SH, 0), stop(1, SH, 0.3)]],
  ]], ...ground(12.3, 21.4, 8.8)]
  const DISC = ell(CX, CY, R)
  out.push(P(wall(DISC, 0.4, 0.6), { fill: C3 }, 'wm-k'), P(wall(DISC, 0.4, 0.6), { fill: SH, 'fill-opacity': 0.35 }, 'wm-k'), P(DISC, { fill: C3 }, 'wm-k'))
  // gold petals between, then the big pink petals over them; each a soft raised shadow first
  const GOLD = Array.from({ length: 8 }, (_, i) => petal(i * 45 - 67.5, 2, 6.6, 1.1)).join('')
  const PINK = Array.from({ length: 8 }, (_, i) => petal(i * 45 - 90, 1.6, 7.9, 1.85)).join('')
  out.push(P(mv(GOLD, 0.15, 0.2), { fill: SH, 'fill-opacity': 0.3 }, 'wm-k'), P(GOLD, { fill: C2 }, 'wm-k'))
  out.push(P(mv(PINK, 0.15, 0.2), { fill: SH, 'fill-opacity': 0.3 }, 'wm-k'), P(PINK, { fill: C1 }, 'wm-k'))
  // a light vein down each pink petal
  out.push(S(Array.from({ length: 8 }, (_, i) => { const a = pol(CX, CY, 3.4, i * 45 - 90), b = pol(CX, CY, 6.4, i * 45 - 90); return `M${q(...a)}L${q(...b)}` }).join(''), SN, 0.45, { 'stroke-opacity': 0.45 }, 'wm-k'))
  // centre: gold disc, pink heart
  out.push(P(mv(ell(CX, CY, 2.3), 0.12, 0.16), { fill: SH, 'fill-opacity': 0.3 }, 'wm-k'), P(ell(CX, CY, 2.3), { fill: C2 }, 'wm-k'), P(ell(CX, CY, 1.05), { fill: C1 }, 'wm-k'))
  // a ring of gold dots near the edge, one past each pink petal tip
  out.push(P(Array.from({ length: 8 }, (_, i) => { const [x, y] = pol(CX, CY, 8.45, i * 45 - 90); return ell(x, y, 0.55) }).join(''), { fill: C2 }, 'wm-a'))
  // the tile's light over the paint and a rim highlight
  out.push(P(DISC, { fill: u(0) }, 'wm-k'))
  out.push(S(`M${q(...pol(CX, CY, 8.95, 195))}A8.95 8.95 0 0 1 ${q(...pol(CX, CY, 8.95, 245))}`, SN, 0.7, { 'stroke-opacity': 0.55 }, 'wm-shine'))
  return out
}
