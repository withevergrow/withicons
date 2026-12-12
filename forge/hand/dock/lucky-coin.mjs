// forge/hand/dock/lucky-coin.mjs — a round cash coin in a light cream material with a raised inner rim, a dark
// square hole and four short marks for its characters, hanging from a red knot and tassel. The generated glyph was a
// gold coin on the gold tile with a small hole that read as a ring or a button. Drawn on the 24 grid, placed with the
// house glyph scale, tile, drop shadow and bottom lip.
import { squircle, D } from '../../styles/_dock-core.mjs'
import { colourway } from '../../styles/_dock-tune.mjs'

const NAME = 'lucky-coin'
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
const CX = 12, CYc = 8.75, R = 6.85
const COIN = circ(CX, CYc, R)
const RIM = circ(CX, CYc, R - 1.35)
// the square hole, its corners softly rounded
const h = 1.75, q = 0.35
const HOLE = `M${p2(CX - h + q, CYc - h)}H${r2(CX + h - q)}Q${p2(CX + h, CYc - h)} ${p2(CX + h, CYc - h + q)}V${r2(CYc + h - q)}` +
  `Q${p2(CX + h, CYc + h)} ${p2(CX + h - q, CYc + h)}H${r2(CX - h + q)}Q${p2(CX - h, CYc + h)} ${p2(CX - h, CYc + h - q)}` +
  `V${r2(CYc - h + q)}Q${p2(CX - h, CYc - h)} ${p2(CX - h + q, CYc - h)}Z`
// four short marks between the hole and the rim (the coin's characters)
const MARKS = `M${p2(CX - 1, CYc - 3.85)}H${r2(CX + 1)}M${p2(CX - 1, CYc + 3.85)}H${r2(CX + 1)}` +
  `M${p2(CX - 3.85, CYc - 1)}V${r2(CYc + 1)}M${p2(CX + 3.85, CYc - 1)}V${r2(CYc + 1)}`
// the cord, a small knot and the tassel
const CORD = `M${p2(CX, CYc + R - 0.5)}V18.75`
const KNOT = 'M12 15.9L13.25 17.15L12 18.4L10.75 17.15Z'
const TASSEL = 'M11.2 18.6H12.8Q13.3 18.6 13.3 19.1V19.4L14.4 21.6Q14.6 22.25 13.9 22.25H10.1Q9.4 22.25 9.6 21.6L10.7 19.4V19.1Q10.7 18.6 11.2 18.6Z'
const FRINGE = 'M10.7 19.6H13.3M11.35 20.1L10.95 22M12 20.1V22M12.65 20.1L13.05 22'

export default function render(icon) {
  const C = colourway(icon || { name: NAME, category: 'lunar-new-year' })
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
      // 3 the coin: lit up and to the left, cream (tint) toward the far side
      ['radialGradient', { id: id(3), cx: fx(9.5), cy: fy(5.5), r: r2(R * S * 1.7), gradientUnits: 'userSpaceOnUse' }, [stop(0, 'shine'), stop(0.4, 'shine'), stop(1, 'tint')]],
      // 4 the tassel: lit on top
      lin(4, 12, fy(16), 12, fy(21.75), [stop(0, 'shine', 0.35), stop(1, 'shine', 0)]),
    ]],
    ...TILE,
    SH(M(COIN + TASSEL + KNOT, D.DROP)),
    // the cord, knot and tassel behind the coin
    ['path', { d: M(CORD), stroke: v('c2'), 'stroke-width': r2(1 * S), 'stroke-linecap': 'round', class: 'wm-a' }],
    ['path', { d: M(KNOT + TASSEL), fill: v('c2'), stroke: v('c2'), 'stroke-width': 0.3, 'stroke-linejoin': 'round', class: 'wm-a' }],
    ['path', { d: M(KNOT + TASSEL), fill: url(4), class: 'wm-shine' }],
    ['path', { d: M(FRINGE), stroke: v('shadow'), 'stroke-opacity': 0.5, 'stroke-width': 0.3, 'stroke-linecap': 'round', class: 'wm-a' }],
    // the coin, its lower lip, raised rim, characters and hole
    ['path', { d: M(COIN, 0.3), fill: v('shadow'), 'fill-opacity': 0.3, class: 'wm-k' }],
    ['path', { d: M(COIN), fill: url(3), class: 'wm-k' }],
    ['path', { d: M(RIM), stroke: v('shadow'), 'stroke-opacity': 0.4, 'stroke-width': 0.45, class: 'wm-k' }],
    ['path', { d: M(MARKS), stroke: v('shadow'), 'stroke-opacity': 0.55, 'stroke-width': r2(0.9 * S), 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', { d: M(HOLE), fill: v('shadow'), class: 'wm-k' }],
  ]
}
