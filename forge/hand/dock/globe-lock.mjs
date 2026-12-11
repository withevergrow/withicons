// forge/hand/dock/globe-lock.mjs — a light globe with tile-coloured meridian and latitude lines, up and left, and in
// the lower right corner a red padlock badge with a light shackle arc and a dark keyhole, set off from the globe by a
// tile-coloured gap. The generated badge was a plain red rounded square with no shackle that read as a sticker. Drawn
// on the 24 grid, placed with the house glyph scale, tile, drop shadow and bottom lip.
import { squircle, D } from '../../styles/_dock-core.mjs'
import { colourway } from '../../styles/_dock-tune.mjs'

const NAME = 'globe-lock'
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
const GX = 10.5, GY = 10.25, GR = 8.25
const GLOBE = circ(GX, GY, GR)
// the meridians (a centre line and an ellipse) and two latitudes, inset from the rim
const LINES = `M${p2(GX, GY - GR + 0.6)}V${r2(GY + GR - 0.6)}` + ell(GX, GY, 3.6, GR - 0.5) +
  `M${p2(GX - GR + 0.5, GY)}H${r2(GX + GR - 0.5)}` +
  `M${p2(GX - 6.6, GY - 4.5)}Q${p2(GX, GY - 3.25)} ${p2(GX + 6.6, GY - 4.5)}M${p2(GX - 6.6, GY + 4.5)}Q${p2(GX, GY + 5.75)} ${p2(GX + 6.6, GY + 4.5)}`
// the padlock: body, shackle arc, keyhole (a round head and a short stem)
const LB = 'M15.5 15.25H20.5Q21.75 15.25 21.75 16.5V20.5Q21.75 21.75 20.5 21.75H15.5Q14.25 21.75 14.25 20.5V16.5Q14.25 15.25 15.5 15.25Z'
const SHACKLE = 'M16 15.5V14A2 2 0 0 1 20 14V15.5'
const KEY = circ(18, 17.9, 0.85) + 'M17.55 18.3H18.45L18.75 20.1H17.25Z'

export default function render(icon) {
  const C = colourway(icon || { name: NAME, category: 'security' })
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
      // 3 the globe: lit up and to the left, the tint toward its far side
      ['radialGradient', { id: id(3), cx: fx(7.5), cy: fy(6), r: r2(GR * S * 1.7), gradientUnits: 'userSpaceOnUse' }, [stop(0, 'shine'), stop(0.45, 'shine'), stop(1, 'tint')]],
      // 4 the lock body: the accent, lit on top
      lin(4, 12, fy(15.25), 12, fy(21.75), [stop(0, 'shine', 0.3), stop(0.5, 'shine', 0), stop(1, 'shadow', 0.2)]),
    ]],
    ...TILE,
    SH(M(GLOBE, D.DROP)),
    // the globe and its lines
    ['path', { d: M(GLOBE, 0.3), fill: v('shadow'), 'fill-opacity': 0.3, class: 'wm-k' }],
    ['path', { d: M(GLOBE), fill: url(3), class: 'wm-k' }],
    ['path', { d: M(LINES), stroke: v('c1'), 'stroke-opacity': 0.8, 'stroke-width': r2(0.9 * S), 'stroke-linecap': 'round', class: 'wm-a' }],
    // the padlock badge: a tile-coloured gap round it, then shackle, body and keyhole
    ['path', { d: M(LB), fill: url(0), stroke: url(0), 'stroke-width': r2(2.6 * S), 'stroke-linejoin': 'round', class: 'wm-s' }],
    ['path', { d: M(SHACKLE), stroke: url(0), 'stroke-width': r2(4.2 * S), 'stroke-linecap': 'round', class: 'wm-s' }],
    ['path', { d: M(LB, D.DROP), fill: v('shadow'), 'fill-opacity': 0.4, class: 'wm-s' }],
    ['path', { d: M(SHACKLE), stroke: v('shine'), 'stroke-width': r2(1.5 * S), 'stroke-linecap': 'round', class: 'wm-s' }],
    ['path', { d: M(LB), fill: v('accent'), class: 'wm-s' }],
    ['path', { d: M(LB), fill: url(4), class: 'wm-s' }],
    ['path', { d: M(KEY), fill: v('shadow'), class: 'wm-s' }],
  ]
}
