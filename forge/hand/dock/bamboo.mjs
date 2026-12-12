// forge/hand/dock/bamboo.mjs — three tall bamboo stalks of different heights in the light glyph material, each ringed
// by dark nodes with a slight swell, and three slim pointed leaves sprouting from the nodes. The generated glyph's
// stubby blocks with leaf stubs read as a cactus or stacked bricks. Drawn on the 24 grid, placed with the house glyph
// scale, tile, drop shadow and bottom lip.
import { squircle, D } from '../../styles/_dock-core.mjs'
import { colourway } from '../../styles/_dock-tune.mjs'

const NAME = 'bamboo'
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
// stalks: centre x, top y, width; nodes: the y of each ring
const STALKS = [
  { x: 6.5, top: 7.5, w: 2.9, nodes: [12, 16.75] },
  { x: 12, top: 2.75, w: 3.1, nodes: [7.25, 12.25, 17] },
  { x: 17.5, top: 9.5, w: 2.9, nodes: [14.25, 18.25] },
]
const BOT = 21.5
// a stalk: straight sides, a rounded cut top
const stalk = ({ x, top, w }) => {
  const h = w / 2
  return `M${p2(x - h, BOT)}V${top + h * 0.6}Q${p2(x - h, top)} ${p2(x, top)}Q${p2(x + h, top)} ${p2(x + h, top + h * 0.6)}V${BOT}Z`
}
const STALK = STALKS.map(stalk).join('')
// each node: a thin dark band, a hair wider than the stalk
const NODES = STALKS.map(({ x, w, nodes }) => nodes.map(y => {
  const h = w / 2 + 0.3
  return `M${p2(x - h, y - 0.45)}H${r2(x + h)}V${r2(y + 0.45)}H${r2(x - h)}Z`
}).join('')).join('')
// slim pointed leaves: base at a node, tip out and up (b = base, t = tip, k = how fat)
const leaf = ([bx, by], [tx, ty], k) => {
  const mx = (bx + tx) / 2, my = (by + ty) / 2, dx = tx - bx, dy = ty - by, L = Math.hypot(dx, dy)
  const nx = -dy / L * k, ny = dx / L * k
  return `M${p2(bx, by)}Q${p2(mx + nx, my + ny)} ${p2(tx, ty)}Q${p2(mx - nx, my - ny)} ${p2(bx, by)}Z`
}
const LEAVES = leaf([13.25, 7.25], [20, 3.5], 2.2) + leaf([5.25, 12], [2.75, 5.75], 1.9) + leaf([18.75, 14.25], [21.5, 9.75], 1.6)
// a lit edge down the left of each stalk
const SHINE = STALKS.map(({ x, top, w }) => `M${p2(x - w / 2 + 0.75, top + 1.75)}V${BOT - 1.25}`).join('')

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
      // 3 the glyph material: bright on top, the tint at the bottom
      lin(3, 12, fy(3), 12, fy(21.5), [stop(0, 'shine'), stop(1, 'tint')]),
    ]],
    ...TILE,
    SH(M(STALK + LEAVES, D.DROP)),
    // the leaves behind the stalks, then the stalks with their nodes
    ['path', { d: M(LEAVES), fill: url(3), class: 'wm-k' }],
    ['path', { d: M(STALK), fill: url(3), class: 'wm-k' }],
    ['path', { d: M(NODES), fill: v('shadow'), 'fill-opacity': 0.75, class: 'wm-k' }],
    ['path', { d: M(SHINE), stroke: v('shine'), 'stroke-opacity': 0.9, 'stroke-width': 0.35, 'stroke-linecap': 'round', class: 'wm-shine' }],
  ]
}
