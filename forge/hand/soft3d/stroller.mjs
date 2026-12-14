// forge/hand/soft3d/stroller.mjs — a pram seen side-on: a chunky rounded navy basket with a pale bumper rim, a light-blue folding hood with ribs over its left half, a dark push handle with a grip rising on the right, and two solid wheels with pale hubs on short legs. Replaces the earlier spindly frame with a pale hood and heavy wheels.
const N = 'stroller'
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
// Roles: basket c1, hood c2, frame + wheels c3, rim + hubs c4. Motion: whole wm-k (rock at 10,19.5), hood wm-a (sway at 10,9.5).
const SH = v('shadow', '#182943'), SN = v('shine', '#FFFFFF')
const C1 = v('c1', '#2C4A7A'), C2 = v('c2', '#9FB9DE'), C3 = v('c3', '#1F1F24'), C4 = v('c4', '#E8EEF7')
export default function render() {
  const out = [GR(0, 1, 2), ...ground(11.8, 21.6, 8.6, 1)]
  // legs and handle behind the basket
  out.push(...tube('M8.2 15.6L6.9 18.4M14.4 15.6L15.7 18.4', C3, 1, { g: 2, dx: 0.2, dy: 0.25 }))
  out.push(...tube('M16.6 11.4L19.3 5.6', C3, 1.15, { g: 2, dx: 0.25, dy: 0.3 }))
  out.push(...tube('M18.3 5.2L21 5.2', C3, 1.6, { g: 1, dx: 0.2, dy: 0.3 }))
  // a cool rim light so the dark frame still reads on dark grounds
  out.push(S('M16.15 11.1L18.85 5.35M18.4 4.65H20.9M7.75 15.6L6.45 18.3', SN, 0.3, { 'stroke-opacity': 0.4 }, 'wm-shine'))
  // the hood: a quarter dome with ribs
  const HOOD = 'M3.4 10.6A7.2 7.2 0 0 1 10.6 3.4V10.6Z'
  out.push(...solid(HOOD, C2, { cls: 'wm-a', g: 0, dx: 0.4, dy: 0.45, n: 2, rim: 0.35 }))
  out.push(S('M10.6 10.4L4.4 7M10.6 10.4L7 4.4', SH, 0.4, { 'stroke-opacity': 0.3 }, 'wm-a'))
  out.push(S('M4.6 8.4A6.2 6.2 0 0 1 8.4 4.6', SN, 0.55, { 'stroke-opacity': 0.7 }, 'wm-a'))
  // the basket and its bumper rim
  const BASK = 'M3.4 10.6H18.2C18.2 14.6 15.4 16.9 10.8 16.9C6.2 16.9 3.4 14.6 3.4 10.6Z'
  out.push(...solid(BASK, C1, { dx: 0.5, dy: 0.55, n: 3, rim: 0.35 }))
  out.push(S('M4.8 12.6Q5.6 15.2 8.6 15.9', SN, 0.5, { 'stroke-opacity': 0.45 }, 'wm-shine'))
  const RIM = rr(2.9, 9.95, 15.8, 1.6, 0.8)
  out.push(...solid(RIM, C4, { g: 1, dx: 0.2, dy: 0.3, n: 1, rim: 0.35 }))
  // wheels
  for (const x of [6.6, 16]) {
    out.push(...solid(ell(x, 19, 2.35), C3, { dx: 0.3, dy: 0.35, n: 2, rim: 0 }))
    out.push(S(ell(x, 19, 2.2), SN, 0.3, { 'stroke-opacity': 0.3 }))
    out.push(P(ell(x, 19, 0.95), { fill: C4 }), P(ell(x, 19, 0.95), { fill: u(0) }))
    out.push(S(`M${q(x - 1.7, 18.4)}Q${q(x - 1.4, 17.3)} ${q(x - 0.5, 17.05)}`, SN, 0.4, { 'stroke-opacity': 0.5 }, 'wm-shine'))
  }
  return out
}
