// forge/hand/soft3d/tombstone.mjs — a gravestone: a thick grey slab with a round arched top standing on a wider darker plinth, a deep dark engraved cross on its face with a lit lower edge, and a tuft of grass at each foot. Replaces the generated grey lump whose engraved bars merged and vanished on dark.
const N = 'tombstone'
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
// Roles: slab c1, engraving c2, grass c3, plinth c4. Motion: whole wm-k (breathe, wiggle at the foot), grass wm-deco.
const SH = v('shadow', '#4A4F55'), SN = v('shine', '#FFFFFF')
const C1 = v('c1', '#A3AAB2'), C2 = v('c2', '#3A3F45'), C3 = v('c3', '#5E9A3E'), C4 = v('c4', '#7A828C')
export default function render() {
  const out = [GR(0, 1), ...ground(12.4, 21.4, 9.4, 1.1)]
  // the slab
  const SLAB = 'M6 18.2V9.4A6 6 0 0 1 18 9.4V18.2Z'
  out.push(...solid(SLAB, C1, { dx: 0.7, dy: 0.55, n: 4, sh: 0.32, rim: 0.35 }))
  out.push(S('M6.9 17.4V9.5A5.1 5.1 0 0 1 10.4 4.65', SN, 0.6, { 'stroke-opacity': 0.75 }, 'wm-shine'))
  // the engraved cross: lit lower-right lip, dark cut, shade at its top edge
  const CR = 'M11.1 6.4H12.9V8.7H15.2V10.5H12.9V15.4H11.1V10.5H8.8V8.7H11.1Z'
  out.push(P(mv(CR, 0.3, 0.3), { fill: SN, 'fill-opacity': 0.55 }))
  out.push(P(CR, { fill: C2 }))
  out.push(S('M11.1 6.4H12.9M8.8 8.7H11.1M12.9 8.7H15.2', SH, 0.35, { 'stroke-opacity': 0.5 }))
  // the plinth
  const BASE = rr(3.8, 17.6, 16.4, 3.2, 1.1)
  out.push(...solid(BASE, C4, { g: 1, dx: 0.5, dy: 0.45, n: 2, rim: 0.35 }))
  out.push(S('M4.9 18.35H19', SN, 0.4, { 'stroke-opacity': 0.5 }, 'wm-shine'))
  // grass tufts at the feet
  for (const [x, s] of [[4.4, 1], [19.7, -1]]) {
    const g = `M${q(x - 1.6 * s, 21)}Q${q(x - 1.6 * s, 19.6)} ${q(x - 2.1 * s, 18.7)}Q${q(x - 0.9 * s, 19.4)} ${q(x - 0.6 * s, 20.2)}Q${q(x - 0.4 * s, 18.6)} ${q(x + 0.2 * s, 17.9)}Q${q(x + 0.5 * s, 19.3)} ${q(x + 0.2 * s, 20.3)}Q${q(x + 0.9 * s, 19.3)} ${q(x + 1.8 * s, 19)}Q${q(x + 1.2 * s, 19.9)} ${q(x + 1.2 * s, 21)}Z`
    out.push(P(g, { fill: C3, stroke: C3, 'stroke-width': 0.3, 'stroke-linejoin': 'round' }, 'wm-deco'), P(g, { fill: u(1) }, 'wm-deco'))
  }
  return out
}
