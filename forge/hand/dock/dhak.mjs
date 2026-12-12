// forge/hand/dock/dhak.mjs — a dhak: an upright barrel drum in the light glyph material with a brighter skin on top,
// dark rims, three rope diamonds laced round its belly, and a crossed pair of sticks resting on the skin. The
// generated glyph's cross-hatched barrel with sticks in dark orange on orange was muddy and unreadable at 24px. Drawn
// on the 24 grid, placed with the house glyph scale, tile, drop shadow and bottom lip.
import { squircle, D } from '../../styles/_dock-core.mjs'
import { colourway } from '../../styles/_dock-tune.mjs'

const NAME = 'dhak'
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
const TY = 9.25, BY = 19.25, RX = 8.1, RY = 2.5
const BODY = `M${p2(12 - RX, TY)}C${p2(12 - RX - 1.75, TY + 3.25)} ${p2(12 - RX - 1.75, BY - 3.25)} ${p2(12 - RX, BY)}` +
  `A${RX} ${RY} 0 0 0 ${p2(12 + RX, BY)}C${p2(12 + RX + 1.75, BY - 3.25)} ${p2(12 + RX + 1.75, TY + 3.25)} ${p2(12 + RX, TY)}Z`
const SKIN = ell(12, TY, RX, RY)
const BOTTOM_RIM = `M${p2(12 - RX, BY)}A${RX} ${RY} 0 0 0 ${p2(12 + RX, BY)}`
// the lacing: two crossing zigzags make three diamonds between the rims
const L0 = TY + 3.25, L1 = BY + 0.25
const LACE = `M4.25 ${L0}L8.1 ${L1}L12 ${L0}L15.9 ${L1}L19.75 ${L0}M4.25 ${L1}L8.1 ${L0}L12 ${L1}L15.9 ${L0}L19.75 ${L1}`
// the sticks: crossed, their beaters resting on the skin
const STICKS = 'M4.5 2.25L14 9M19.5 2.25L10 9'
const BEATERS = circ(14, 9, 1.05) + circ(10, 9, 1.05)

export default function render(icon) {
  const C = colourway(icon || { name: NAME, category: 'indian-festivals' })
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
      // 3 the drum's body: the light material, deepening to the tint at the bottom
      lin(3, 12, fy(TY), 12, fy(BY + RY), [stop(0, 'shine'), stop(1, 'tint')]),
      // 4 its rounded sides: shaded at the edges
      lin(4, fx(3.5), 12, fx(20.5), 12, [stop(0, 'shadow', 0.3), stop(0.3, 'shadow', 0), stop(0.7, 'shadow', 0), stop(1, 'shadow', 0.3)]),
    ]],
    ...TILE,
    SH(M(BODY, D.DROP)),
    // the barrel, its rounded shading and the dark bottom rim
    ['path', { d: M(BODY), fill: url(3), class: 'wm-k' }],
    ['path', { d: M(BODY), fill: url(4), class: 'wm-k' }],
    ['path', { d: M(BOTTOM_RIM), stroke: v('shadow'), 'stroke-width': r2(1.1 * S), 'stroke-linecap': 'round', class: 'wm-k' }],
    // the rope lacing
    ['path', { d: M(LACE), stroke: v('shadow'), 'stroke-opacity': 0.8, 'stroke-width': r2(0.85 * S), 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: 'wm-a' }],
    // the skin, brighter, with its dark rim
    ['path', { d: M(SKIN), fill: v('shine'), stroke: v('shadow'), 'stroke-width': r2(1.1 * S), class: 'wm-k' }],
    // the sticks
    ['path', { d: M(STICKS, D.DROP), stroke: v('shadow'), 'stroke-opacity': 0.35, 'stroke-width': r2(1.1 * S + 0.3), 'stroke-linecap': 'round', class: 'wm-shadow' }],
    ['path', { d: M(STICKS), stroke: v('shadow'), 'stroke-width': r2(1.1 * S), 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', { d: M(BEATERS), fill: v('shadow'), class: 'wm-k' }],
  ]
}
