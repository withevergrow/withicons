// forge/hand/soft3d/toran.mjs — a festive door toran: a red cord sagging gently across the top, a row of six small scalloped marigold beads (orange and yellow, with a dark heart) strung on it, and between them five slim mango leaves hanging straight down, each with a midrib. Replaces the earlier drawing whose orange blobs on green read as peppers.
const N = 'toran'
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
// Roles: cord c1, leaves c2, marigolds c3 / c4. Motion: whole wm-k (sway at the cord), leaves wm-a (sway).
const SH = v('shadow', '#631414'), SN = v('shine', '#FFFFFF')
const C1 = v('c1', '#C62828'), C2 = v('c2', '#43A047'), C3 = v('c3', '#FF9800'), C4 = v('c4', '#FFC107')
const sag = x => { const t = (x - 1.2) / 21.6; return 4.6 + 3.2 * t * (1 - t) }
// a scalloped flower outline: n bumps on radius r
const scal = (cx, cy, r, n, b = 1.2, ph = -90) => {
  const p = Array.from({ length: n }, (_, i) => { const a = (ph + i * 360 / n) * Math.PI / 180; return [cx + r * Math.cos(a), cy + r * Math.sin(a)] })
  const rb = r * Math.sin(Math.PI / n) * b
  return `M${q(...p[0])}` + p.map((_, i) => `A${f(rb)} ${f(rb)} 0 0 1 ${q(...p[(i + 1) % n])}`).join('') + 'Z'
}
const XS = [4.3, 8.15, 12, 15.85, 19.7], BS = [2.4, 6.23, 10.08, 13.92, 17.77, 21.6]
export default function render() {
  const out = [GR(0, 2, 3), ...ground(12, 21.3, 6, 1)]
  // mango leaves hang from the cord between the beads
  for (const x of XS) {
    const y = sag(x) + 0.7
    const L = `M${q(x, y)}C${q(x + 1.75, y + 2.2)} ${q(x + 1.6, y + 7.4)} ${q(x, y + 12)}C${q(x - 1.6, y + 7.4)} ${q(x - 1.75, y + 2.2)} ${q(x, y)}Z`
    out.push(...solid(L, C2, { cls: 'wm-a', g: 2, dx: 0.3, dy: 0.35, rim: 0.25, n: 2 }))
    out.push(S(`M${q(x, y + 1.5)}L${q(x, y + 10.4)}`, SH, 0.35, { 'stroke-opacity': 0.35 }, 'wm-a'))
    out.push(S(`M${q(x - 0.95, y + 3)}Q${q(x - 1.25, y + 5.6)} ${q(x - 0.75, y + 8)}`, SN, 0.4, { 'stroke-opacity': 0.55 }, 'wm-shine'))
  }
  // the cord
  out.push(...tube('M1.2 4.6Q12 7.8 22.8 4.6', C1, 1.25, { g: 3 }))
  // marigold beads
  BS.forEach((x, i) => {
    const y = sag(x) - 0.1, c = i % 2 ? C4 : C3
    const d = scal(x, y, 1.38, 8, 1.25)
    out.push(...solid(d, c, { dx: 0.3, dy: 0.35, rim: 0.3, n: 1, base: ell(x, y, 1.45) }))
    out.push(P(ell(x + 0.1, y + 0.1, 0.4), { fill: SH, 'fill-opacity': 0.4 }))
    out.push(S(`M${q(x - 0.95, y - 0.35)}Q${q(x - 0.8, y - 0.95)} ${q(x - 0.25, y - 1.05)}`, SN, 0.4, { 'stroke-opacity': 0.75 }, 'wm-shine'))
  })
  return out
}
