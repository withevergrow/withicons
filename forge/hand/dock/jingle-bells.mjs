// forge/hand/dock/jingle-bells.mjs — two round sleigh bells in a light cream material, each with a ridge round its
// middle and a dark sound slot (a hole and a slit), hung on short ribbons from a red bow. The generated glyph painted
// gold bells and a gold ribbon on the gold tile, so the shapes merged and nothing read at 24px. Drawn on the 24 grid,
// placed with the house glyph scale, tile, drop shadow and bottom lip.
import { squircle, D } from '../../styles/_dock-core.mjs'
import { colourway } from '../../styles/_dock-tune.mjs'

const NAME = 'jingle-bells'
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
const BY = 15.5, BR = 4.5, BX = [7.25, 16.75]
const BELLS = BX.map(x => circ(x, BY, BR)).join('')
// the small loop on top of each bell
const LOOPS = BX.map(x => circ(x, BY - BR - 0.35, 0.95)).join('')
// the ridge round the middle (a soft arc) and the sound slot
const RIDGE = BX.map(x => `M${p2(x - BR + 0.4, BY - 0.9)}Q${p2(x, BY + 0.35)} ${p2(x + BR - 0.4, BY - 0.9)}`).join('')
const SLOT = BX.map(x => `M${p2(x, BY + 1.85)}V${r2(BY + BR - 0.2)}`).join('')
const HOLE = BX.map(x => circ(x, BY + 1.85, 0.95)).join('')
// the bow: two loops, a knot, and the ribbons down to the bells
const BOW = 'M12 7.25C10.25 3.75 6.25 3 6.25 5.75C6.25 8.25 10 8.5 12 7.25ZM12 7.25C13.75 3.75 17.75 3 17.75 5.75C17.75 8.25 14 8.5 12 7.25Z'
const KNOT = circ(12, 7.25, 1.45)
const RIBBON = `M11.5 7.75L${p2(BX[0] + 0.5, BY - BR - 0.9)}M12.5 7.75L${p2(BX[1] - 0.5, BY - BR - 0.9)}`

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
      // 3 the bells: lit up and to the left, cream (tint) toward the far side
      ['radialGradient', { id: id(3), cx: fx(10), cy: fy(11), r: r2(9 * S), gradientUnits: 'userSpaceOnUse' }, [stop(0, 'shine'), stop(0.45, 'shine'), stop(1, 'tint')]],
      // 4 the bow: lit on top
      lin(4, 12, fy(4), 12, fy(8.5), [stop(0, 'shine', 0.35), stop(1, 'shine', 0)]),
    ]],
    ...TILE,
    SH(M(BELLS + BOW + LOOPS, D.DROP)),
    // the ribbons and bow (the badge)
    ['path', { d: M(RIBBON), stroke: v('c2'), 'stroke-width': r2(1.5 * S), 'stroke-linecap': 'round', class: 'wm-s' }],
    // the bells: loops, bodies, lower lip, ridge, then the dark sound slots
    ['path', { d: M(LOOPS), stroke: url(3), 'stroke-width': r2(0.8 * S), class: 'wm-k' }],
    ['path', { d: M(BELLS, 0.3), fill: v('shadow'), 'fill-opacity': 0.3, class: 'wm-k' }],
    ['path', { d: M(BELLS), fill: url(3), class: 'wm-k' }],
    ['path', { d: M(RIDGE), stroke: v('shadow'), 'stroke-opacity': 0.35, 'stroke-width': 0.4, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', { d: M(SLOT), stroke: v('shadow'), 'stroke-width': r2(0.85 * S), 'stroke-linecap': 'round', class: 'wm-a' }],
    ['path', { d: M(HOLE), fill: v('shadow'), class: 'wm-a' }],
    ['path', { d: M(BOW), fill: v('c2'), class: 'wm-s' }],
    ['path', { d: M(BOW), fill: url(4), class: 'wm-s' }],
    ['path', { d: M(KNOT), fill: v('c2'), stroke: v('shadow'), 'stroke-opacity': 0.25, 'stroke-width': 0.25, class: 'wm-s' }],
  ]
}
