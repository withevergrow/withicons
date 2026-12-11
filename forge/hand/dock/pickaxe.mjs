// forge/hand/dock/pickaxe.mjs — a miner's pickaxe: a straight handle in the second material (wood) rising from the
// lower left, and across its top a light steel head that curves into two sharp points, held by a dark collar. The
// generated glyph fused head and handle into one thick curved bar that read as an umbrella or a hook. Drawn on the 24
// grid, placed with the house glyph scale, tile, drop shadow and bottom lip.
import { squircle, D } from '../../styles/_dock-core.mjs'
import { colourway } from '../../styles/_dock-tune.mjs'

const NAME = 'pickaxe'
const S = D.GLYPH, CY = D.CY
const r2 = n => +n.toFixed(2)
const fx = x => r2(12 + (x - 12) * S)
const fy = (y, dy = 0) => r2(CY + (y - 12) * S + dy)
// map absolute path data drawn on the 24 grid onto the tile (uniform scale, so arcs keep their shape)
function M(d, dy = 0) {
  const t = d.match(/[A-Za-z]|-?\d*\.?\d+/g)
  let out = '', i = 0, c = ''
  const n = () => +t[i++]
  const pt = () => `${fx(n())} ${fy(n(), dy)} `
  while (i < t.length) {
    if (/[A-Za-z]/.test(t[i])) { c = t[i++]; out += c; if (c === 'Z') continue }
    if (c === 'M' || c === 'L') out += pt()
    else if (c === 'H') out += fx(n()) + ' '
    else if (c === 'V') out += fy(n(), dy) + ' '
    else if (c === 'Q') out += pt() + pt()
    else if (c === 'C') out += pt() + pt() + pt()
    else if (c === 'A') out += `${r2(n() * S)} ${r2(n() * S)} ${n()} ${n()} ${n()} ` + pt()
    else i++
  }
  return out.replace(/ ([A-Z])/g, '$1').trim()
}
const p2 = (x, y) => `${r2(x)} ${r2(y)}`
// a full circle / ellipse on the 24 grid (two arcs; rot in degrees)
const circ = (cx, cy, r) => `M${p2(cx - r, cy)}A${r2(r)} ${r2(r)} 0 1 1 ${p2(cx + r, cy)}A${r2(r)} ${r2(r)} 0 1 1 ${p2(cx - r, cy)}Z`
const ell = (cx, cy, rx, ry, rot = 0) => {
  const a = rot * Math.PI / 180, ux = Math.cos(a) * rx, uy = Math.sin(a) * rx
  return `M${p2(cx - ux, cy - uy)}A${r2(rx)} ${r2(ry)} ${rot} 1 1 ${p2(cx + ux, cy + uy)}A${r2(rx)} ${r2(ry)} ${rot} 1 1 ${p2(cx - ux, cy - uy)}Z`
}
// the head's own frame: u along the head, w out along the handle (toward the upper right)
const H = [14.5, 9.5]                                  // where the handle meets the head
const U = [Math.SQRT1_2, Math.SQRT1_2], W = [Math.SQRT1_2, -Math.SQRT1_2]
const at = (u, w) => p2(H[0] + U[0] * u + W[0] * w, H[1] + U[1] * u + W[1] * w)
// a crescent: two sharp tips, the outer (upper) edge bowed out, the inner edge bowed less
const HEAD = `M${at(-9, -2)}C${at(-5.5, 2.6)} ${at(-2.5, 4.1)} ${at(0, 4.1)}C${at(2.5, 4.1)} ${at(5.5, 2.6)} ${at(9, -2)}` +
  `C${at(5, -0.3)} ${at(2, 0.1)} ${at(0, 0.1)}C${at(-2, 0.1)} ${at(-5, -0.3)} ${at(-9, -2)}Z`
// the collar that holds the head on the handle
const COLLAR = `M${at(-2, -1.5)}L${at(2, -1.5)}L${at(2, 1.75)}L${at(-2, 1.75)}Z`
// the handle
const A = [4.25, 19.75]
const HANDLE = `M${p2(A[0], A[1])}L${at(0, 1)}`
const HW = 3.1                                     // handle width on the grid

export default function render(icon) {
  // the handle's wood defaults to a warm yellow (c2); a palette's c2 recolours it
  const C = { ...colourway(icon || { name: NAME, category: 'objects' }), c2: '#FFD166' }
  const id = n => `wg-dock-${NAME}-${n}`
  const url = n => `url(#${id(n)})`
  const v = role => `var(--with-dock-${role}, ${C[role]})`
  const stop = (offset, role, op) => ['stop', op == null ? { offset, 'stop-color': v(role) } : { offset, 'stop-color': v(role), 'stop-opacity': op }]
  const lin = (n, x1, y1, x2, y2, stops) => ['linearGradient', { id: id(n), x1, y1, x2, y2, gradientUnits: 'userSpaceOnUse' }, stops]
  const tile = squircle(D.X0, D.Y0, D.X1, D.Y1, D.R, D.SMOOTH)
  const rim = squircle(D.X0 + 0.16, D.Y0 + 0.16, D.X1 - 0.16, D.Y1 - 0.16, D.R - 0.16, D.SMOOTH)
  const TILE = [
    ['path', { d: squircle(D.X0 + 0.2, D.Y0 + 0.5, D.X1 - 0.2, D.Y1 + 0.5, D.R, D.SMOOTH), fill: v('shadow'), 'fill-opacity': 0.28, class: 'wm-shadow' }],
    ['path', { d: tile, fill: url(0), class: 'wm-deco' }],
    ['path', { d: tile, fill: url(1), class: 'wm-deco' }],
    ['path', { d: rim, stroke: url(2), 'stroke-width': 0.32, class: 'wm-deco' }],
  ]
  const TILE_DEFS = [
    lin(0, 12, 3, 12, 33, [stop(0, 'c1'), stop(1, 'shadow')]),
    ['radialGradient', { id: id(1), cx: 12, cy: 1, r: 14, gradientUnits: 'userSpaceOnUse' }, [stop(0, 'shine', 0.42), stop(0.55, 'shine', 0.1), stop(1, 'shine', 0)]],
    lin(2, 12, 2, 12, 22, [stop(0, 'shine', 0.75), stop(0.3, 'shine', 0), stop(0.7, 'shadow', 0), stop(1, 'shadow', 0.55)]),
  ]
  // the glyph's soft shadow on the tile
  const SH = d => ['path', { d, fill: v('shadow'), 'fill-opacity': 0.4, stroke: v('shadow'), 'stroke-opacity': 0.3, 'stroke-width': 0.7, 'stroke-linejoin': 'round', class: 'wm-shadow' }]
  const SHL = (d, w) => ['path', { d, stroke: v('shadow'), 'stroke-opacity': 0.4, 'stroke-width': r2(w * S + 0.7), 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: 'wm-shadow' }]
  return [
    ['defs', {}, [
      ...TILE_DEFS,
      // 3 the steel head: bright on top, the tint toward its lower edge
      lin(3, fx(18), fy(4), fx(12), fy(13), [stop(0, 'shine'), stop(1, 'tint')]),
      // 4 the handle: lit along its upper side
      lin(4, fx(8), fy(14), fx(9.5), fy(15.5), [stop(0, "shine", 0.3), stop(1, "shine", 0)]),
    ]],
    ...TILE,
    SHL(M(HANDLE, D.DROP), HW),
    SH(M(HEAD, D.DROP)),
    // the handle, in the second material
    ['path', { d: M(HANDLE), stroke: v('c2'), 'stroke-width': r2(HW * S), 'stroke-linecap': 'round', class: 'wm-a' }],
    ['path', { d: M(HANDLE), stroke: url(4), 'stroke-width': r2(HW * S), 'stroke-linecap': 'round', class: 'wm-shine' }],
    // the head, its lower lip and lit edge, and the collar
    ['path', { d: M(HEAD, 0.3), fill: v('shadow'), 'fill-opacity': 0.3, stroke: v('shadow'), 'stroke-opacity': 0.3, 'stroke-width': 0.3, 'stroke-linejoin': 'round', class: 'wm-k' }],
    ['path', { d: M(HEAD), fill: url(3), stroke: url(3), 'stroke-width': 0.3, 'stroke-linejoin': 'round', class: 'wm-k' }],
    ['path', { d: M(COLLAR), fill: v('shadow'), 'fill-opacity': 0.85, stroke: v('shadow'), 'stroke-opacity': 0.85, 'stroke-width': 0.4, 'stroke-linejoin': 'round', class: 'wm-k' }],
  ]
}
