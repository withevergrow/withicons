// forge/hand/soft3d/rakhi.mjs — a rakhi: one big six-petal red flower with a gold heart and a pink jewel, on a thick red cord running across with a gold twist, ending on each side in a gold bead and a tassel of thick loose red threads. Replaces the earlier busy many-petal flower that shrank to a speck at 24px.
const N = 'rakhi'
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
// Roles: petals + cord c2, gold c1, jewel c3. Motion: whole wm-k (sway), jewel wm-s (twinkle).
const SH = v('shadow', '#806104'), SN = v('shine', '#FFFFFF')
const C1 = v('c1', '#FFC107'), C2 = v('c2', '#D32F2F'), C3 = v('c3', '#E91E63')
const scal = (cx, cy, r, n, b = 1.2, ph = -90) => {
  const p = Array.from({ length: n }, (_, i) => { const a = (ph + i * 360 / n) * Math.PI / 180; return [cx + r * Math.cos(a), cy + r * Math.sin(a)] })
  const rb = r * Math.sin(Math.PI / n) * b
  return `M${q(...p[0])}` + p.map((_, i) => `A${f(rb)} ${f(rb)} 0 0 1 ${q(...p[(i + 1) % n])}`).join('') + 'Z'
}
const CX = 12, CY = 10.6
export default function render() {
  const out = [GR(0, 2, 3), ...ground(12, 21, 7.5, 1)]
  // the cord and its gold twist
  const CORD = 'M2.2 12.2Q12 14 21.8 12.2'
  out.push(...tube(CORD, C2, 1.5, { g: 3 }))
  out.push(S(CORD, C1, 0.45, { 'stroke-dasharray': '0.8 1.1', 'stroke-opacity': 0.9 }))
  // tassels at both ends
  for (const x of [2.6, 21.4]) {
    out.push(...tube(`M${q(x, 12.4)}L${q(x, 14.6)}`, C2, 0.7, { g: 2, dx: 0.15, dy: 0.2 }))
    // a tassel of thick loose threads splaying from the bead
    for (const [ex, ey] of [[-1.15, 19.3], [1.15, 19.3], [-0.4, 19.8], [0.4, 19.8]]) out.push(...tube(`M${q(x + ex * 0.25, 15.6)}Q${q(x + ex * 0.6, 17.2)} ${q(x + ex, ey)}`, C2, 0.75, { g: 2, dx: 0.15, dy: 0.2 }))
    out.push(S(`M${q(x - 0.9, 16.3)}H${f(x + 0.9)}`, C1, 0.6))
    out.push(...solid(ell(x, 14.9, 1.05), C1, { dx: 0.2, dy: 0.25, n: 1, rim: 0.3 }))
  }
  // six round petals, each its own soft solid (back ones first so every petal edge shows)
  const PET = [0, 1, 2, 3, 4, 5].map(i => { const a = (-90 + i * 60) * Math.PI / 180; return [CX + 3.65 * Math.cos(a), CY + 3.65 * Math.sin(a)] })
  for (const [x, y] of [PET[0], PET[5], PET[1], PET[4], PET[2], PET[3]]) {
    out.push(...solid(ell(x, y, 2.45), C2, { dx: 0.3, dy: 0.38, n: 2, sh: 0.22, rim: 0.35 }))
  }
  out.push(...solid(ell(CX, CY, 3.05), C1, { dx: 0.3, dy: 0.4, n: 2, rim: 0.3 }))
  out.push(S(ell(CX, CY, 2.4), SH, 0.3, { 'stroke-opacity': 0.25, 'stroke-dasharray': '0.4 0.75' }))
  out.push(P(mv(ell(CX, CY, 1.65), 0.2, 0.25), { fill: SH, 'fill-opacity': 0.35 }, 'wm-s'))
  out.push(P(ell(CX, CY, 1.65), { fill: C3 }, 'wm-s'), P(ell(CX, CY, 1.65), { fill: u(0) }, 'wm-s'))
  out.push(P(ell(CX - 0.5, CY - 0.55, 0.45), { fill: SN, 'fill-opacity': 0.9 }, 'wm-s'))
  out.push(S('M7.3 8.6Q7.7 7 9.1 6.4', SN, 0.6, { 'stroke-opacity': 0.7 }, 'wm-shine'))
  return out
}
