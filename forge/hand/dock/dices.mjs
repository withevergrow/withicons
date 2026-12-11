// forge/hand/dock/dices.mjs — a pair of dice seen from above at an angle: a big die in front showing its lit top face
// (one red pip), its left face (two) and its shaded right face (three), and a smaller die behind it up and to the
// left. The generated glyph's two flat rounded squares read as a puzzle or a snake logo. Drawn on the 24 grid,
// placed with the house glyph scale, tile, drop shadow and bottom lip.
import { squircle, D } from '../../styles/_dock-core.mjs'
import { colourway } from '../../styles/_dock-tune.mjs'

const NAME = 'dices'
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
// a cube in this view: top vertex (x, y), half-width w, top-face half-height h, side height z
const cube = (x, y, w, h, z) => {
  const T = [x, y], R = [x + w, y + h], B = [x, y + 2 * h], L = [x - w, y + h]
  const R2 = [R[0], R[1] + z], B2 = [B[0], B[1] + z], L2 = [L[0], L[1] + z]
  const P = (...ps) => 'M' + ps.map(p => p2(...p)).join('L') + 'Z'
  // a point on a face: origin o, edge vectors a and b, fractions s and t
  const on = (o, a, b, s, t) => [o[0] + a[0] * s + b[0] * t, o[1] + a[1] * s + b[1] * t]
  return {
    all: P(T, R, R2, B2, L2, L),
    top: P(T, R, B, L), left: P(L, B, B2, L2), right: P(B, R, R2, B2),
    topAt: (s, t) => on(L, [w, -h], [w, h], s, t),
    leftAt: (s, t) => on(L, [w, h], [0, z], s, t),
    rightAt: (s, t) => on(B, [w, -h], [0, z], s, t),
  }
}
const FRONT = cube(14.25, 8.75, 6.5, 3.25, 6.75)
const BACK = cube(8.25, 3.25, 4.75, 2.4, 5.25)
// pips: flattened on the top face, round on the sides
const pip = ([x, y], r, top) => top ? ell(x, y, r * 1.25, r * 0.7) : circ(x, y, r)
const FRONT_TOP = pip(FRONT.topAt(0.5, 0.5), 1.05, true)
const FRONT_SIDE = [FRONT.leftAt(0.28, 0.3), FRONT.leftAt(0.72, 0.7)].map(p => pip(p, 0.82)).join('') +
  [FRONT.rightAt(0.22, 0.25), FRONT.rightAt(0.5, 0.5), FRONT.rightAt(0.78, 0.75)].map(p => pip(p, 0.78)).join('')
const BACK_PIPS = pip(BACK.topAt(0.5, 0.5), 0.8, true) + [BACK.leftAt(0.3, 0.3), BACK.leftAt(0.7, 0.7)].map(p => pip(p, 0.62)).join('')

export default function render(icon) {
  const C = colourway(icon || { name: NAME, category: 'objects' })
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
  const die = (c, k) => [
    // the rounded silhouette, then the three faces: lit top, light left, shaded right
    ['path', { d: M(c.all), fill: v('tint'), stroke: v('tint'), 'stroke-width': 0.55, 'stroke-linejoin': 'round', class: 'wm-k' }],
    ['path', { d: M(c.top), fill: url(3), class: 'wm-k' }],
    ['path', { d: M(c.right), fill: v('shadow'), 'fill-opacity': 0.22, class: 'wm-k' }],
    ...(k ? [['path', { d: M(c.all), fill: v('shadow'), 'fill-opacity': k, stroke: v('shadow'), 'stroke-opacity': k, 'stroke-width': 0.55, 'stroke-linejoin': 'round', class: 'wm-k' }]] : []),
  ]
  return [
    ['defs', {}, [
      ...TILE_DEFS,
      // 3 the top faces: the brightest light
      lin(3, 12, fy(3), 12, fy(15), [stop(0, 'shine'), stop(1, 'shine', 0.85)]),
    ]],
    ...TILE,
    SH(M(BACK.all, D.DROP)),
    // the die behind, a touch darker
    ...die(BACK, 0.1),
    ['path', { d: M(BACK_PIPS), fill: v('shadow'), class: 'wm-k' }],
    // a tile-coloured gap round the front die, then the die
    ['path', { d: M(FRONT.all), fill: url(0), stroke: url(0), 'stroke-width': r2(2 * S), 'stroke-linejoin': 'round', class: 'wm-k' }],
    SH(M(FRONT.all, D.DROP)),
    ...die(FRONT, 0),
    ['path', { d: M(FRONT_SIDE), fill: v('shadow'), class: 'wm-k' }],
    ['path', { d: M(FRONT_TOP), fill: v('accent'), class: 'wm-k' }],
  ]
}
