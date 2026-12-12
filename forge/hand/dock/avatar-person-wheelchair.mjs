// forge/hand/dock/avatar-person-wheelchair.mjs — a person seated in a wheelchair, seen from the side facing right, in
// the dock avatar voice: a skin-coloured head with hair, a light top and trousers set off by a tile-coloured gap, one
// big light wheel ring with its hub, a light backrest and footrest. The generated glyph's brown figure and wheel on the
// teal tile merged into one dark blob with a detached head. Drawn on the 24 grid, placed with the house glyph scale.
import { personColors } from '../../styles/_dock-people.mjs'
import { squircle, D } from '../../styles/_dock-core.mjs'
import { colourway } from '../../styles/_dock-tune.mjs'

const NAME = 'avatar-person-wheelchair'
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
// the wheel
const WX = 9.5, WY = 16, WR = 5.1, WW = 1.95
const WHEEL = circ(WX, WY, WR)
const HUB = circ(WX, WY, 1.05)
// the chair: backrest with its push handle, and the front frame down to the footrest
const FRAME = 'M5 8.25H6.75V14.25H15.25L17 19.75H20'
// the person: head, hair, torso, thigh, shin, shoe
const HEAD = circ(11.75, 4.75, 2.6)
const HAIR = 'M9.15 4.9C9 2.75 10.5 1.75 12 1.85C13.5 1.95 14.5 2.85 14.35 3.75C13.25 3.55 12.25 3.85 11.5 4.6C11.1 4.2 10.55 4.15 10.3 4.6C10.1 5.1 10.45 5.6 10.6 5.95C10.1 6.3 9.3 6.1 9.15 4.9Z'
const TORSO = 'M10.25 9.75L10.75 13.25'
const LEG = 'M10.75 13.25H15.5L16.25 18.5'
const SHOE = 'M16.25 18.85H18.25'

export default function render(icon) {
  const icn = icon || { name: NAME, category: 'avatars' }
  const C = personColors(icn, colourway(icn))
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
  // a tile-coloured gap: the accent, then the tile's deepening over it
  const gap = (d, w) => ['accent', 'url'].map(p => ['path', { d: M(d), stroke: p === 'url' ? url(0) : v('accent'), 'stroke-width': r2(w * S), 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: 'wm-k' }])
  return [
    ['defs', {}, [
      // 0 the tile: the accent, deepening toward the ink (the avatar tiles' recipe)
      lin(0, 12, 2, 12, 22, [stop(0, 'ink', 0), stop(1, 'ink', 0.32)]),
      ['radialGradient', { id: id(1), cx: 12, cy: 1, r: 14, gradientUnits: 'userSpaceOnUse' }, [stop(0, 'shine', 0.42), stop(0.55, 'shine', 0.1), stop(1, 'shine', 0)]],
      lin(2, 12, 2, 12, 22, [stop(0, 'shine', 0.75), stop(0.3, 'shine', 0), stop(0.7, 'ink', 0), stop(1, 'ink', 0.4)]),
      // 3 the wheel and chair: the light material
      lin(3, 12, fy(8), 12, fy(21), [stop(0, 'shine'), stop(1, 'shine', 0.82)]),
      // 4 a soft light over the head and clothes
      lin(4, 12, fy(2), 12, fy(12), [stop(0, 'shine', 0.38), stop(0.6, 'shine', 0)]),
    ]],
    ['path', { d: squircle(D.X0 + 0.2, D.Y0 + 0.5, D.X1 - 0.2, D.Y1 + 0.5, D.R, D.SMOOTH), fill: v('ink'), 'fill-opacity': 0.2, class: 'wm-shadow' }],
    ['path', { d: tile, fill: v('accent'), class: 'wm-deco' }],
    ['path', { d: tile, fill: url(0), class: 'wm-deco' }],
    ['path', { d: tile, fill: url(1), class: 'wm-deco' }],
    ['path', { d: rim, stroke: url(2), 'stroke-width': 0.32, class: 'wm-deco' }],
    // one soft shadow of the whole figure on the tile
    ['path', { d: M(HEAD, D.DROP), fill: v('ink'), 'fill-opacity': 0.12, class: 'wm-shadow' }],
    ['path', { d: M(WHEEL, D.DROP), fill: 'none', stroke: v('ink'), 'stroke-opacity': 0.12, 'stroke-width': r2(WW * S + 0.3), class: 'wm-shadow' }],
    // the chair: frame, then the wheel ring and hub
    ['path', { d: M(FRAME), stroke: url(3), 'stroke-width': r2(1.3 * S), 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: 'wm-a' }],
    ['path', { d: M(WHEEL), stroke: url(3), 'stroke-width': r2(WW * S), class: 'wm-a' }],
    ['path', { d: M(HUB), fill: url(3), class: 'wm-a' }],
    // a tile-coloured gap round the body, then the body: top, trousers, shoe
    ...gap(TORSO, 3.6 + 1.4), ...gap(LEG, 2.9 + 1.4),
    ['path', { d: M(TORSO), stroke: v('c4'), 'stroke-width': r2(3.6 * S), 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', { d: M(LEG), stroke: v('c4'), 'stroke-width': r2(2.9 * S), 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: 'wm-k' }],
    ['path', { d: M(SHOE), stroke: v('c2'), 'stroke-width': r2(1.7 * S), 'stroke-linecap': 'round', class: 'wm-k' }],
    // the head: skin, hair, a soft light, an eye
    ['path', { d: M(HEAD), fill: v('c1'), class: 'wm-k' }],
    ['path', { d: M(HAIR), fill: v('c2'), class: 'wm-k' }],
    ['path', { d: M(HEAD), fill: url(4), class: 'wm-shine' }],
    ['path', { d: M(circ(13.1, 4.85, 0.38)), fill: v('ink'), class: 'wm-k' }],
  ]
}
