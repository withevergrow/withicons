// forge/hand/soft3d/snow-globe.mjs — a snow globe: a clear glass sphere with a white glow on its upper left, holding a small green pine with snow on its tiers standing on a white snow mound with a few flakes, seated in a separate flared wooden base with a collar. Replaces the generated cyan blob whose base merged into the glass and whose tree was lumpy.
const N = 'snow-globe'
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
// Roles: glass c1, tree c2, wood c3, snow c4, glass edge ink. Motion: whole wm-k (rock), tree wm-a (sway at 12,14).
const SH = v('shadow', '#173F19'), SN = v('shine', '#FFFFFF')
const C1 = v('c1', '#CFE7F7'), C2 = v('c2', '#2E7D32'), C3 = v('c3', '#8B5A2B'), C4 = v('c4', '#FFFFFF'), INK = v('ink', '#12304A')
const GX = 12, GY = 9.4, GR_ = 7
export default function render() {
  const out = [GR(2, 4), ...ground(12.3, 21.3, 7.8, 1.1)]
  // glass: tinted body
  const G = ell(GX, GY, GR_)
  out.push(P(G, { fill: C1, 'fill-opacity': 0.75 }))
  // snow mound inside the bottom of the sphere
  const MD = `M5.95 13Q12 11.2 18.05 13A${GR_} ${GR_} 0 0 1 5.95 13Z`
  out.push(P(MD, { fill: C4 }), P(MD, { fill: INK, 'fill-opacity': 0.08 }), S('M6.4 13Q12 11.5 17.6 13', INK, 0.3, { 'stroke-opacity': 0.25 }))
  // the pine: trunk, three tiers with snow on top
  out.push(P(rr(11.35, 11.2, 1.3, 1.6, 0.3), { fill: C3 }, 'wm-a'))
  const tiers = [[8.2, 4.2, 3.3], [6.2, 3.5, 2.8], [4.3, 2.6, 2.4]]
  for (const [y0, w, h] of tiers) {
    const yb = y0 + h + 1.4
    const T = `M${q(GX, y0)}L${q(GX + w, yb)}Q${q(GX, yb + 0.6)} ${q(GX - w, yb)}Z`
    out.push(P(T, { fill: C2, stroke: C2, 'stroke-width': 0.7, 'stroke-linejoin': 'round' }, 'wm-a'))
    out.push(P(T, { fill: u(2) }, 'wm-a'))
    const k = 0.42, xr = GX + w * k, yr = y0 + (yb - y0) * k
    out.push(P(`M${q(GX, y0 - 0.25)}L${q(xr + 0.2, yr)}Q${q(GX + w * 0.2, yr + 0.55)} ${q(GX, yr - 0.05)}Q${q(GX - w * 0.2, yr + 0.55)} ${q(GX - w * k - 0.2, yr)}Z`, { fill: C4, stroke: C4, 'stroke-width': 0.4, 'stroke-linejoin': 'round' }, 'wm-a'))
  }
  // flakes
  for (const [x, y, r] of [[7.6, 7.2, 0.45], [16.2, 5.6, 0.45], [16.6, 9.8, 0.38], [8.4, 3.9, 0.35], [14.9, 3.4, 0.32]]) out.push(P(ell(x, y, r), { fill: C4, stroke: INK, 'stroke-width': 0.15, 'stroke-opacity': 0.25 }, 'wm-deco'))
  // glass: glow, rim, glint
  out.push(P(G, { fill: u(4), 'fill-opacity': 0.75 }))
  out.push(S(G, INK, 0.5, { 'stroke-opacity': 0.4 }))
  out.push(S('M6.9 7.6A5.5 5.5 0 0 1 9.8 4.1', SN, 0.95, { 'stroke-opacity': 0.9 }, 'wm-shine'))
  out.push(S('M6.75 9.6V9.7', SN, 0.8, { 'stroke-opacity': 0.8 }, 'wm-shine'))
  out.push(S('M17.2 12.4A6 6 0 0 1 14.6 15.1', SN, 0.5, { 'stroke-opacity': 0.45 }, 'wm-shine'))
  // the base: flared wooden foot and a collar holding the globe
  const BASE = 'M7.4 15.8H16.6L18.3 19.2Q18.6 20.4 17.3 20.4H6.7Q5.4 20.4 5.7 19.2Z'
  out.push(...solid(BASE, C3, { g: 2, dx: 0.4, dy: 0.45, n: 2, rim: 0.3 }))
  out.push(S('M6.2 19.2L7.7 16.4', SN, 0.45, { 'stroke-opacity': 0.45 }, 'wm-shine'))
  const COL = rr(6.6, 14.6, 10.8, 1.9, 0.95)
  out.push(...solid(COL, C3, { g: 2, dx: 0.3, dy: 0.35, n: 1, rim: 0.3 }))
  out.push(P(COL, { fill: SN, 'fill-opacity': 0.12 }))
  out.push(S('M7.6 15H11', SN, 0.4, { 'stroke-opacity': 0.6 }, 'wm-shine'))
  return out
}
