// forge/hand/dock/beef.mjs — a T-bone style steak: a rounded cut with a light fat rim, the meat in the tile's deep red,
// a round marrow bone and two light marbling streaks. The generated glyph was a single white swirl with a dot that
// read as a spiral or a pig snout. Drawn on the 24 grid, placed with the house glyph scale, tile, drop shadow and lip.
import { squircle, D } from '../../styles/_dock-core.mjs'
import { colourway } from '../../styles/_dock-tune.mjs'

const NAME = 'beef'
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
// the cut, on the 24 grid: fuller on the left, a soft waist low right
const CUT = 'M4.75 7C7.75 3.75 14.25 3.5 18.5 5.5C21.5 7 22 10.75 20.5 13.75C19.25 16.25 17.75 17.25 17.25 19C16.75 21 14 21.75 11.25 20.75C7.75 19.5 4.25 18.75 2.9 15.25C1.75 12.25 2.5 9.25 4.75 7Z'
// the meat inside the fat rim (the cut shrunk about its centre)
const scale = (d, k, cx, cy) => d.replace(/(-?\d*\.?\d+) (-?\d*\.?\d+)/g, (_, x, y) => `${r2(cx + (x - cx) * k)} ${r2(cy + (y - cy) * k)}`)
const MEAT = scale(CUT, 0.76, 12.25, 12.4)
const BONE = circ(8.5, 10.5, 2.6), MARROW = circ(8.5, 10.5, 1.05)
const MARBLE = 'M12.5 8.25C14.25 8.75 15.75 9.75 17.75 9.25M11.25 15.75C13 14.5 15 15.5 16.75 14.25'

export default function render(icon) {
  const C = colourway(icon || { name: NAME, category: 'food' })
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
      // 3 the fat and bone: the light glyph material
      lin(3, 12, fy(4), 12, fy(21), [stop(0, 'shine'), stop(1, 'tint')]),
      // 4 the meat: the tile colour, deepening fast to its shadow
      lin(4, 12, fy(6), 12, fy(19), [stop(0, 'c1'), stop(1, 'shadow')]),
    ]],
    ...TILE,
    SH(M(CUT, D.DROP)),
    // the fat rim, then the meat inside it
    ['path', { d: M(CUT), fill: url(3), class: 'wm-k' }],
    ['path', { d: M(MEAT, 0.35), fill: v('shadow'), 'fill-opacity': 0.35, class: 'wm-k' }],
    ['path', { d: M(MEAT), fill: url(4), class: 'wm-k' }],
    // marbling and the bone
    ['path', { d: M(MARBLE), stroke: v('tint'), 'stroke-opacity': 0.8, 'stroke-width': 0.6, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', { d: M(BONE), fill: url(3), class: 'wm-a' }],
    ['path', { d: M(MARROW), fill: v('shadow'), 'fill-opacity': 0.55, class: 'wm-a' }],
  ]
}
