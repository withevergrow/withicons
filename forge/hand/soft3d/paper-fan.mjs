// forge/hand/soft3d/paper-fan.mjs — an open folding fan: a half circle of five broad blades in alternating dark and
// light silk with a gold rim, wooden sticks showing between the pivot and the leaf, a gold pivot rivet and a short
// wooden handle below. Replaces the red fan whose ribs were unreadable at 24px. Roles (fan palettes): silk c1,
// sticks + handle c2, rivet + rim c3, light silk c4. Motion: the whole fan wm-k (flutters from the rivet).
const N = 'paper-fan'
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
const C1 = v('c1', '#D7261E'), C2 = v('c2', '#8A5A2B'), C3 = v('c3', '#F4C542'), C4 = v('c4', '#FF8F86')
const CX = 12, CY = 16.4, R0 = 4.2, R1 = 9.6
export default function render() {
  const out = [['defs', {}, GR()], ...ground(12.2, 21.4, 8.6)]
  // the handle below the pivot
  out.push(...solid('M11 16.4H13V20.2C13 20.7 12.6 21 12 21C11.4 21 11 20.7 11 20.2Z', C2, 'wm-k', 1, 0.3, 0.25))
  // the leaf's thickness under all five blades
  const LEAF = `M${q(...pol(CX, CY, R0, 180))}L${q(...pol(CX, CY, R1, 180))}A${R1} ${R1} 0 0 1 ${q(...pol(CX, CY, R1, 360))}L${q(...pol(CX, CY, R0, 360))}A${R0} ${R0} 0 0 0 ${q(...pol(CX, CY, R0, 180))}Z`
  out.push(P(wall(LEAF, 0.4, 0.5), { fill: C1 }, 'wm-k'), P(wall(LEAF, 0.4, 0.5), { fill: SH, 'fill-opacity': 0.4 }, 'wm-k'))
  // sticks from the pivot to the leaf (all six fold lines)
  out.push(S(Array.from({ length: 6 }, (_, i) => `M${q(...pol(CX, CY, 0.6, 180 + i * 36))}L${q(...pol(CX, CY, R0 + 0.3, 180 + i * 36))}`).join(''), C2, 1, {}, 'wm-k'))
  // five blades, each a wedge of the half ring, alternating dark and light silk
  for (let i = 0; i < 5; i++) {
    const a0 = 180 + i * 36, a1 = a0 + 36
    const d = `M${q(...pol(CX, CY, R0, a0))}L${q(...pol(CX, CY, R1, a0))}A${R1} ${R1} 0 0 1 ${q(...pol(CX, CY, R1, a1))}L${q(...pol(CX, CY, R0, a1))}A${R0} ${R0} 0 0 0 ${q(...pol(CX, CY, R0, a0))}Z`
    out.push(P(d, { fill: i % 2 ? C4 : C1 }, 'wm-k'), P(d, { fill: u(1) }, 'wm-k'))
  }
  // the fold creases (dark on one side of each fold) and the gold rim
  out.push(S(Array.from({ length: 4 }, (_, i) => `M${q(...pol(CX, CY, R0, 216 + i * 36))}L${q(...pol(CX, CY, R1 - 0.2, 216 + i * 36))}`).join(''), SH, 0.4, { 'stroke-opacity': 0.35 }, 'wm-k'))
  out.push(S(`M${q(...pol(CX, CY, R1 - 0.55, 181))}A${f(R1 - 0.55)} ${f(R1 - 0.55)} 0 0 1 ${q(...pol(CX, CY, R1 - 0.55, 359))}`, C3, 0.75, {}, 'wm-k'))
  out.push(S(`M${q(...pol(CX, CY, R0 + 0.4, 182))}A${f(R0 + 0.4)} ${f(R0 + 0.4)} 0 0 1 ${q(...pol(CX, CY, R0 + 0.4, 358))}`, C3, 0.45, { 'stroke-opacity': 0.8 }, 'wm-k'))
  // the outer guard sticks along both edges
  out.push(S(`M${q(...pol(CX, CY, 0.8, 180))}L${q(...pol(CX, CY, R1, 180))}M${q(...pol(CX, CY, 0.8, 360))}L${q(...pol(CX, CY, R1, 360))}`, C2, 1.1, {}, 'wm-k'))
  // pivot rivet
  out.push(...solid(ell(CX, CY, 1.25), C3, 'wm-k', 0, 0.2, 0.25))
  out.push(P(ell(CX - 0.35, CY - 0.35, 0.35), { fill: SN, 'fill-opacity': 0.8 }, 'wm-shine'))
  // studio highlight on the leaf
  out.push(S(`M${q(...pol(CX, CY, R1 - 1.6, 198))}A${f(R1 - 1.6)} ${f(R1 - 1.6)} 0 0 1 ${q(...pol(CX, CY, R1 - 1.6, 238))}`, SN, 0.6, { 'stroke-opacity': 0.55 }, 'wm-shine'))
  return out
}
