// forge/hand/soft3d/ring-box.mjs — an open ring box seen from the front: the red lid tipped up behind with its dark velvet lining, the red base below with a dark cushion, and a gold ring standing in the cushion slit with a pale faceted diamond on top and a glint. Replaces the generated red lump with no lid and an unreadable ring.
const N = 'ring-box'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const id = n => `wg-soft3d-${N}-${n}`, u = n => `url(#${id(n)})`
const stop = (o, c, op) => ['stop', op == null ? { offset: o, 'stop-color': c } : { offset: o, 'stop-color': c, 'stop-opacity': op }]
const P = (d, a, cls = 'wm-k') => ['path', { d, ...a, class: cls }]
const S = (d, stroke, w, extra = {}, cls = 'wm-k') => P(d, { fill: 'none', stroke, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', ...extra }, cls)
const q = (x, y) => `${f(x)} ${f(y)}`
const ell = (x, y, rx, ry = rx) => `M${q(x - rx, y)}A${f(rx)} ${f(ry)} 0 1 0 ${q(x + rx, y)}A${f(rx)} ${f(ry)} 0 1 0 ${q(x - rx, y)}Z`
const rr = (x, y, w, h, r) => `M${q(x + r, y)}L${q(x + w - r, y)}A${f(r)} ${f(r)} 0 0 1 ${q(x + w, y + r)}L${q(x + w, y + h - r)}A${f(r)} ${f(r)} 0 0 1 ${q(x + w - r, y + h)}L${q(x + r, y + h)}A${f(r)} ${f(r)} 0 0 1 ${q(x, y + h - r)}L${q(x, y + r)}A${f(r)} ${f(r)} 0 0 1 ${q(x + r, y)}Z`
const poly = (...p) => 'M' + p.map(([x, y]) => q(x, y)).join('L') + 'Z'
// move an absolute M L C Q H V A Z path; wall() stacks moved copies into the lower-right thickness
const mv = (d, dx, dy) => d.replace(/([MLCQHVA])([^MLCQHVAZ]*)/g, (m, c, s) => c + s.trim().split(/[\s,]+/).filter(Boolean).map(Number)
  .map((x, i) => c === 'H' ? x + dx : c === 'V' ? x + dy : c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx)).map(f).join(' '))
const wall = (d, dx = 0.45, dy = 0.55, n = 3) => Array.from({ length: n }, (_, i) => mv(d, dx * (i + 1) / n, dy * (i + 1) / n)).join('')
// soft contact shadow on the ground
const ground = (cx, cy, rx, ry = 1.2) => [[1, 0.06], [0.8, 0.08], [0.6, 0.11]].map(([k, o]) => P(ell(cx, cy, f(rx * k), f(ry * k)), { fill: SH, 'fill-opacity': o }, 'wm-shadow'))
// 0 face light from the upper left, 1 diagonal tone, 2 rounded across x, 3 rounded across y, 4 glossy glow
const GR = (...use) => ['defs', {}, [
  ['radialGradient', { id: id(0), cx: 0.32, cy: 0.26, r: 0.9 }, [stop(0, SN, 0.55), stop(0.38, SN, 0.06), stop(0.68, SH, 0), stop(1, SH, 0.3)]],
  ['linearGradient', { id: id(1), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.34), stop(0.42, SN, 0), stop(0.62, SH, 0), stop(1, SH, 0.24)]],
  ['linearGradient', { id: id(2), x1: 0, y1: 0, x2: 1, y2: 0 }, [stop(0, SN, 0.32), stop(0.35, SN, 0), stop(0.6, SH, 0), stop(1, SH, 0.3)]],
  ['linearGradient', { id: id(3), x1: 0, y1: 0, x2: 0, y2: 1 }, [stop(0, SN, 0.4), stop(0.4, SN, 0), stop(0.6, SH, 0), stop(1, SH, 0.32)]],
  ['radialGradient', { id: id(4), cx: 0.36, cy: 0.3, r: 0.75 }, [stop(0, SN, 0.85), stop(0.28, SN, 0.25), stop(0.55, SN, 0), stop(1, SH, 0.28)]],
].filter(g => use.includes(+g[1].id.split('-').pop()))]
// a solid: thickness wall (colour + shade), the face, its light, a thin rim
const solid = (d, c, { cls = 'wm-k', g = 0, dx = 0.45, dy = 0.55, sh = 0.3, rim = 0.22, n = 3, base } = {}) => {
  const o = []
  if (dx || dy) { const W = wall(base || d, dx, dy, n); o.push(P(W, { fill: c }, cls), P(W, { fill: SH, 'fill-opacity': sh }, cls)) }
  o.push(P(d, { fill: c }, cls), P(d, { fill: u(g) }, cls))
  if (rim) o.push(S(d, SH, 0.4, { 'stroke-opacity': rim }, cls))
  return o
}
// a thick rounded tube along a path: wall, body, light
const tube = (d, c, w, { cls = 'wm-k', g = 2, dx = 0.3, dy = 0.4, sh = 0.3 } = {}) => [S(mv(d, dx, dy), c, w, {}, cls), S(mv(d, dx, dy), SH, w, { 'stroke-opacity': sh }, cls), S(d, c, w, {}, cls), S(d, u(g), w, {}, cls)]
// Roles: box c1, ring c2, diamond c3, velvet c4. Motion: box wm-k (pop), ring wm-a (pop at 12,13.5), diamond + glint wm-s (twinkle at 12,6.5).
const SH = v('shadow', '#470C16'), SN = v('shine', '#FFFFFF')
const C1 = v('c1', '#9E1B32'), C2 = v('c2', '#E8B53A'), C3 = v('c3', '#E6F4FF'), C4 = v('c4', '#5A0E1C'), INK = v('ink', '#2A0A10')
export default function render() {
  const out = [GR(0, 1, 2), ...ground(12.4, 21.3, 8.8)]
  // the lid, open behind, showing its lining
  out.push(...solid(rr(4.8, 2.8, 14.4, 10, 2.2), C1, { g: 1, dx: 0.4, dy: 0.4, n: 2 }))
  const LIN = rr(6.3, 4.3, 11.4, 7.6, 1.3)
  out.push(P(LIN, { fill: C4 }), P(LIN, { fill: u(0) }), S(LIN, SH, 0.45, { 'stroke-opacity': 0.4 }))
  out.push(S('M5.6 11V5.2Q5.6 3.6 7.2 3.6H11', SN, 0.5, { 'stroke-opacity': 0.55 }, 'wm-shine'))
  // the base and its cushion
  const BASE = rr(4, 12.4, 16, 8, 2)
  out.push(P(mv(rr(4.8, 12.4, 14.4, 1, 0.5), 0, -0.2), { fill: SH, 'fill-opacity': 0.25 }))
  out.push(...solid(BASE, C1, { g: 1, dx: 0.55, dy: 0.6, n: 3, rim: 0.3 }))
  out.push(S('M4.9 18.6V14.4Q4.9 13.3 6 13.3', SN, 0.5, { 'stroke-opacity': 0.5 }, 'wm-shine'))
  const CU = rr(5.8, 13.1, 12.4, 2.8, 1.4)
  out.push(P(CU, { fill: C4 }), P(CU, { fill: u(0) }))
  // the ring band, its foot tucked into the slit
  const RING = ell(12, 10.75, 2.55, 2.75)
  out.push(S(mv(RING, 0.25, 0.3), SH, 1.15, { 'stroke-opacity': 0.35 }, 'wm-a'))
  out.push(S(RING, C2, 1.15, {}, 'wm-a'), S(RING, u(2), 1.15, {}, 'wm-a'))
  out.push(S('M9.75 10.2Q9.9 8.9 10.9 8.4', SN, 0.4, { 'stroke-opacity': 0.8 }, 'wm-a'))
  const LIP = rr(5.8, 13.95, 12.4, 1.95, 0.95)
  out.push(P(LIP, { fill: C4 }), P(LIP, { fill: SN, 'fill-opacity': 0.08 }))
  out.push(S('M7 13.95H17', SH, 0.35, { 'stroke-opacity': 0.5 }))
  // the diamond
  const G = poly([9.4, 7], [10.7, 5.7], [13.3, 5.7], [14.6, 7], [12, 9.7])
  out.push(P(mv(G, 0.3, 0.35), { fill: SH, 'fill-opacity': 0.35 }, 'wm-s'))
  out.push(P(G, { fill: C3 }, 'wm-s'))
  out.push(P(poly([9.4, 7], [10.7, 5.7], [11.4, 7]), { fill: SN, 'fill-opacity': 0.7 }, 'wm-s'))
  out.push(P(poly([11.4, 7], [12.6, 7], [12, 9.7]), { fill: SN, 'fill-opacity': 0.5 }, 'wm-s'))
  out.push(P(poly([12.6, 7], [14.6, 7], [12, 9.7]), { fill: INK, 'fill-opacity': 0.22 }, 'wm-s'))
  out.push(P(poly([13.3, 5.7], [14.6, 7], [12.6, 7]), { fill: INK, 'fill-opacity': 0.12 }, 'wm-s'))
  out.push(S('M9.4 7H14.6M11.4 7L12 9.7L12.6 7M10.7 5.7L11.4 7M13.3 5.7L12.6 7', INK, 0.25, { 'stroke-opacity': 0.3 }, 'wm-s'))
  out.push(S(G, INK, 0.3, { 'stroke-opacity': 0.35 }, 'wm-s'))
  // glint
  out.push(P('M16.4 4.1L16.75 5.15L17.8 5.5L16.75 5.85L16.4 6.9L16.05 5.85L15 5.5L16.05 5.15Z', { fill: SN, 'fill-opacity': 0.95 }, 'wm-s'))
  return out
}
