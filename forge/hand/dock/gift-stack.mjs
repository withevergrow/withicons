// forge/hand/dock/gift-stack.mjs — a stack of three separate presents: a wide light box at the bottom left with a
// green ribbon, a small green box beside it with a light ribbon, and a light box on top with a ribbon and one gold
// bow. The generated glyph overlapped red boxes and red ribbons on the red tile into an abstract mess. Drawn on the 24
// grid, placed with the house glyph scale, tile, drop shadow and bottom lip.
import { squircle, D } from '../../styles/_dock-core.mjs'
import { colourway } from '../../styles/_dock-tune.mjs'

const NAME = 'gift-stack'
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
// a box with softly rounded corners
const box = (x0, y0, x1, y1, r = 0.9) =>
  `M${p2(x0 + r, y0)}H${r2(x1 - r)}Q${p2(x1, y0)} ${p2(x1, y0 + r)}V${r2(y1 - r)}Q${p2(x1, y1)} ${p2(x1 - r, y1)}` +
  `H${r2(x0 + r)}Q${p2(x0, y1)} ${p2(x0, y1 - r)}V${r2(y0 + r)}Q${p2(x0, y0)} ${p2(x0 + r, y0)}Z`
// the boxes
const BIG = box(2.5, 13.5, 15, 21.5)
const SIDE = box(16.25, 15.25, 21.5, 21.5)
const TOP = box(4, 7, 13.5, 12.5)
// their lids: a darker band along the top of each box
const LIDS = box(2.5, 13.5, 15, 15.4, 0.9) + box(4, 7, 13.5, 8.75, 0.9)
// the ribbons: a vertical band (and a cross band on the big box)
const RIB_BIG = 'M7.9 13.5H9.6V21.5H7.9Z'
const RIB_SIDE = 'M18.2 15.25H19.55V21.5H18.2ZM16.25 17.8H21.5V19.1H16.25Z'
const RIB_TOP = 'M8 7H9.5V12.5H8Z'
// the bow on the top box: two loops and a knot
const BOW = 'M8.75 6.75C7.25 3.75 3.75 3 3.75 5.25C3.75 7.25 7 7.5 8.75 6.75ZM8.75 6.75C10.25 3.75 13.75 3 13.75 5.25C13.75 7.25 10.5 7.5 8.75 6.75Z'
const KNOT = circ(8.75, 6.75, 1.25)

export default function render(icon) {
  const C = colourway(icon || { name: NAME, category: 'christmas' })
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
      // 3 the light boxes: bright on top, the tint toward the bottom
      lin(3, 12, fy(5), 12, fy(21.5), [stop(0, 'shine'), stop(1, 'tint')]),
      // 4 the green box and ribbons: lit on top
      lin(4, 12, fy(13), 12, fy(21.5), [stop(0, 'shine', 0.3), stop(1, 'shine', 0)]),
    ]],
    ...TILE,
    SH(M(BIG + SIDE + TOP + BOW, D.DROP)),
    // the light boxes, their lids, their c2 ribbons
    ['path', { d: M(BIG + TOP), fill: url(3), class: 'wm-k' }],
    ['path', { d: M(LIDS), fill: v('shadow'), 'fill-opacity': 0.12, class: 'wm-k' }],
    ['path', { d: M(RIB_BIG + RIB_TOP), fill: v('c2'), class: 'wm-k' }],
    // the small box in the second material with a light ribbon
    ['path', { d: M(SIDE), fill: v('c2'), class: 'wm-k' }],
    ['path', { d: M(SIDE), fill: url(4), class: 'wm-shine' }],
    ['path', { d: M(RIB_SIDE), fill: url(3), class: 'wm-k' }],
    // the bow
    ['path', { d: M(BOW), fill: v('accent'), class: 'wm-a' }],
    ['path', { d: M(KNOT), fill: v('accent'), stroke: v('shadow'), 'stroke-opacity': 0.3, 'stroke-width': 0.25, class: 'wm-a' }],
  ]
}
