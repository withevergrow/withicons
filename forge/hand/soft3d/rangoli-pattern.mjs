// forge/hand/soft3d/rangoli-pattern.mjs — a rangoli tile: a purple disc with a gold outer ring, eight clear pink petals radiating from a gold and orange centre, and eight gold dots between the petal tips. Replaces the earlier busy star that went muddy at 24px.
const N = 'rangoli-pattern'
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
// Roles: disc c3, petals c1, rings + dots c2, centre c4. Motion: whole wm-k (spin), dots wm-a (twinkle).
const SH = v('shadow', '#750F32'), SN = v('shine', '#FFFFFF')
const C1 = v('c1', '#E91E63'), C2 = v('c2', '#FFC107'), C3 = v('c3', '#7B1FA2'), C4 = v('c4', '#FF7043')
const CX = 12, CY = 11.4
const rot = (pts, deg) => { const a = deg * Math.PI / 180, c = Math.cos(a), s = Math.sin(a); return pts.map(([x, y]) => [CX + x * c - y * s, CY + x * s + y * c]) }
export default function render() {
  const out = [GR(0, 4), ...ground(12.4, 21.6, 8, 1.1)]
  const D = ell(CX, CY, 9.2)
  out.push(...solid(D, C3, { dx: 0.55, dy: 0.65, n: 3, rim: 0.3 }))
  out.push(S(ell(CX, CY, 8.1), C2, 0.75))
  // eight petals
  for (let k = 0; k < 8; k++) {
    const [a, c1, c2, t, c3, c4] = rot([[2, 0], [3.4, 1.7], [6, 1.25], [7.4, 0], [6, -1.25], [3.4, -1.7]], k * 45 - 90)
    const d = `M${q(...a)}C${q(...c1)} ${q(...c2)} ${q(...t)}C${q(...c3)} ${q(...c4)} ${q(...a)}Z`
    out.push(P(mv(d, 0.2, 0.25), { fill: SH, 'fill-opacity': 0.3 }))
    out.push(P(d, { fill: C1 }), P(d, { fill: u(0) }))
    const [m0, m1] = rot([[3.2, -0.35], [5.6, -0.3]], k * 45 - 90)
    out.push(S(`M${q(...m0)}L${q(...m1)}`, SN, 0.4, { 'stroke-opacity': 0.5 }))
  }
  // dots between the petal tips
  for (let k = 0; k < 8; k++) { const [[x, y]] = rot([[6.6, 0]], k * 45 - 67.5); out.push(P(ell(x, y, 0.72), { fill: C2 }, 'wm-a')) }
  // the centre
  out.push(...solid(ell(CX, CY, 2.5), C2, { g: 0, dx: 0.2, dy: 0.25, n: 1, rim: 0.3 }))
  out.push(P(ell(CX, CY, 1.25), { fill: C4 }), P(ell(CX, CY, 1.25), { fill: u(4) }))
  out.push(S('M4.6 8.4Q5.8 5.2 8.6 3.7', SN, 0.7, { 'stroke-opacity': 0.55 }, 'wm-shine'))
  return out
}
