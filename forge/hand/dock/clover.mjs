// forge/hand/dock/clover.mjs — a four-leaf clover turned 45 degrees: four heart-shaped leaves, each with its notch at
// the outer edge and a fine vein down its middle, around a small heart, on a curved stem. The generated glyph's four
// fat round lobes on the axes read as a medical cross or a puzzle at 24px. Drawn on the 24 grid, placed with the house
// glyph scale, tile, drop shadow and bottom lip.
import { squircle, D } from '../../styles/_dock-core.mjs'
import { colourway } from '../../styles/_dock-tune.mjs'

const NAME = 'clover'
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
const OX = 12, OY = 10.5                        // the clover's centre
// one heart leaf in its own frame: tip at the centre side (y = 0), the notch out at y = 7.2 (scaled by K, set off by GAP)
const K = 1, GAP = 0.75
const LEAF = [
  ['M', [0, 0.4]],
  ['C', [-1.6, 1.6], [-4.3, 3.3], [-4.3, 5.7]],
  ['C', [-4.3, 7.4], [-3, 8.4], [-1.8, 8.4]],
  ['C', [-0.9, 8.4], [-0.3, 7.9], [0, 7.2]],
  ['C', [0.3, 7.9], [0.9, 8.4], [1.8, 8.4]],
  ['C', [3, 8.4], [4.3, 7.4], [4.3, 5.7]],
  ['C', [4.3, 3.3], [1.6, 1.6], [0, 0.4]],
]
// place a leaf frame point at angle a (degrees, 0 = pointing down the page)
const put = (a, [x, y]) => {
  const t = a * Math.PI / 180, c = Math.cos(t), s = Math.sin(t)
  const X = x * K, Y = y * K + GAP
  return p2(OX + X * c - Y * s, OY + X * s + Y * c)
}
const leaf = a => LEAF.map(([cmd, ...pts]) => cmd + pts.map(p => put(a, p)).join(' ')).join('') + 'Z'
const ANG = [45, 135, 225, 315]
const LEAVES = ANG.map(leaf).join('')
const VEINS = ANG.map(a => `M${put(a, [0, 1.6])}L${put(a, [0, 6.2])}`).join('')
const STEM = `M${p2(OX, OY + 1)}C${p2(OX + 0.25, OY + 5)} ${p2(OX + 1.5, OY + 8.5)} ${p2(OX + 4, OY + 10.25)}`

export default function render(icon) {
  const C = colourway(icon || { name: NAME, category: 'nature' })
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
      // 3 the glyph material: bright on top, the tint at the bottom
      lin(3, 12, fy(2), 12, fy(21), [stop(0, 'shine'), stop(1, 'tint')]),
    ]],
    ...TILE,
    SH(M(LEAVES, D.DROP)),
    SHL(M(STEM, D.DROP), 1.7),
    // the stem, then the four leaves over its top
    ['path', { d: M(STEM), stroke: url(3), 'stroke-width': r2(1.7 * S), 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', { d: M(LEAVES, 0.3), fill: v('shadow'), 'fill-opacity': 0.12, class: 'wm-k' }],
    ['path', { d: M(LEAVES), fill: url(3), class: 'wm-k' }],
    // the veins in the tile colour
    ['path', { d: M(VEINS), stroke: v('c1'), 'stroke-opacity': 0.55, 'stroke-width': 0.5, 'stroke-linecap': 'round', class: 'wm-shine' }],
  ]
}
