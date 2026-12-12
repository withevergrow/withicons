// forge/hand/dock/roller-coaster.mjs — a roller coaster: one bold track that climbs a tall hill, dives into a valley and
// runs through a full loop, standing on a row of supports over a ground rail, with a little yellow cart cresting the hill.
// The generated glyph was a jumble of bars and a loose cart. Drawn on the 24 grid with the house tile, shadow, keyline and lip.
import { squircle, D } from '../../styles/_dock-core.mjs'
import { WAYS, colourway } from '../../styles/_dock-tune.mjs'

const r2 = n => +(+n).toFixed(2)
const p2 = (x, y) => `${r2(x)} ${r2(y)}`
// a full circle / ellipse on the 24 grid (two arcs)
const circ = (x, y, r) => `M${p2(x - r, y)}A${r2(r)} ${r2(r)} 0 1 1 ${p2(x + r, y)}A${r2(r)} ${r2(r)} 0 1 1 ${p2(x - r, y)}Z`
const ell = (x, y, rx, ry) => `M${p2(x - rx, y)}A${r2(rx)} ${r2(ry)} 0 1 1 ${p2(x + rx, y)}A${r2(rx)} ${r2(ry)} 0 1 1 ${p2(x - rx, y)}Z`
// a polygon / polyline through points
const poly = (pts, close = true) => 'M' + pts.map(p => p2(p[0], p[1])).join('L') + (close ? 'Z' : '')

// the house tile and materials, with a uniform map from the 24 drawing grid (scale S about cx0, cy0) onto the tile
function ctx(NAME, icon, S, cx0, cy0, C0) {
  const C = C0 || colourway(icon || { name: NAME })
  const id = n => `wg-dock-${NAME}-${n}`, url = n => `url(#${id(n)})`
  const v = role => `var(--with-dock-${role}, ${C[role]})`
  const stop = (offset, role, op) => ['stop', op == null ? { offset, 'stop-color': v(role) } : { offset, 'stop-color': v(role), 'stop-opacity': op }]
  const lin = (n, x1, y1, x2, y2, stops) => ['linearGradient', { id: id(n), x1, y1, x2, y2, gradientUnits: 'userSpaceOnUse' }, stops]
  const fx = x => r2(12 + (x - cx0) * S)
  const fy = (y, dy = 0) => r2(D.CY + (y - cy0) * S + dy)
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
  const tile = squircle(D.X0, D.Y0, D.X1, D.Y1, D.R, D.SMOOTH)
  const rim = squircle(D.X0 + 0.16, D.Y0 + 0.16, D.X1 - 0.16, D.Y1 - 0.16, D.R - 0.16, D.SMOOTH)
  // defs 0-3 are the house set (3 = the light glyph material over [gy0, gy1] on the grid); extras follow from 4
  const head = (gy0, gy1, extra = []) => [
    ['defs', {}, [
      lin(0, 12, 3, 12, 33, [stop(0, 'c1'), stop(1, 'shadow')]),
      ['radialGradient', { id: id(1), cx: 12, cy: 1, r: 14, gradientUnits: 'userSpaceOnUse' }, [stop(0, 'shine', 0.42), stop(0.55, 'shine', 0.1), stop(1, 'shine', 0)]],
      lin(2, 12, 2, 12, 22, [stop(0, 'shine', 0.75), stop(0.3, 'shine', 0), stop(0.7, 'shadow', 0), stop(1, 'shadow', 0.55)]),
      lin(3, 12, fy(gy0), 12, fy(gy1), [stop(0, 'shine'), stop(1, 'tint')]),
      ...extra,
    ]],
    ['path', { d: squircle(D.X0 + 0.2, D.Y0 + 0.5, D.X1 - 0.2, D.Y1 + 0.5, D.R, D.SMOOTH), fill: v('shadow'), 'fill-opacity': 0.28, class: 'wm-shadow' }],
    ['path', { d: tile, fill: url(0), class: 'wm-deco' }],
    ['path', { d: tile, fill: url(1), class: 'wm-deco' }],
    ['path', { d: rim, stroke: url(2), 'stroke-width': 0.32, class: 'wm-deco' }],
  ]
  const cl = cls => (cls ? { class: cls } : {})
  const sw = w => r2(w * S)
  const round = { 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }
  // the soft shadow of the glyph on the tile: filled shapes and strokes
  const shade = d => ['path', { d: M(d, D.DROP), fill: v('shadow'), 'fill-opacity': 0.4, stroke: v('shadow'), 'stroke-opacity': 0.3, 'stroke-width': 0.7, 'stroke-linejoin': 'round', class: 'wm-shadow' }]
  const shadeS = (d, w) => ['path', { d: M(d, D.DROP), stroke: v('shadow'), 'stroke-opacity': 0.4, 'stroke-width': r2(w * S + 0.7), ...round, class: 'wm-shadow' }]
  // a crisp deep keyline hugging a piece (its lip included), so a light piece never melts into a light tile
  const key = (d, cls) => ['path', { d: M(d) + M(d, D.LIP), stroke: v('shadow'), 'stroke-opacity': 0.6, 'stroke-width': 0.8, 'stroke-linejoin': 'round', ...cl(cls) }]
  const keyS = (d, w, cls) => ['path', { d: M(d) + M(d, D.LIP), stroke: v('shadow'), 'stroke-opacity': 0.6, 'stroke-width': r2(w * S + 0.8), ...round, ...cl(cls) }]
  // a raised filled piece: its darker bottom lip, then the piece
  const raised = (d, fill, cls, extra = {}) => [
    ['path', { d: M(d, D.LIP), fill, ...cl(cls), ...extra }],
    ['path', { d: M(d, D.LIP), fill: v('shadow'), 'fill-opacity': 0.3, ...cl(cls), ...extra }],
    ['path', { d: M(d), fill, ...cl(cls), ...extra }],
  ]
  // a raised stroked piece (limbs, rails, tails)
  const raisedS = (d, w, paint, cls, extra = {}) => [
    ['path', { d: M(d, D.LIP), stroke: paint, 'stroke-width': sw(w), ...round, ...cl(cls), ...extra }],
    ['path', { d: M(d, D.LIP), stroke: v('shadow'), 'stroke-opacity': 0.3, 'stroke-width': sw(w), ...round, ...cl(cls), ...extra }],
    ['path', { d: M(d), stroke: paint, 'stroke-width': sw(w), ...round, ...cl(cls), ...extra }],
  ]
  const flat = (d, fill, cls, extra = {}) => ['path', { d: M(d), fill, ...cl(cls), ...extra }]
  const line = (d, w, paint, cls, extra = {}) => ['path', { d: M(d), stroke: paint, 'stroke-width': sw(w), ...round, ...cl(cls), ...extra }]
  return { C, id, url, v, stop, lin, fx, fy, M, head, shade, shadeS, key, keyS, raised, raisedS, flat, line, S }
}


const NAME = 'roller-coaster'
const HILL = [[2.6, 18.4], [5.4, 18.4], [5.2, 7.2], [8.6, 7.2]]
const DIVE = [[8.6, 7.2], [12, 7.2], [11.6, 16.8], [15, 16.8]]
const LOOP_C = [17.2, 12.8], LOOP_R = 4
const TRACK = `M${p2(...HILL[0])}C${p2(...HILL[1])} ${p2(...HILL[2])} ${p2(...HILL[3])}C${p2(...DIVE[1])} ${p2(...DIVE[2])} ${p2(...DIVE[3])}H21.4`
const LOOP = circ(LOOP_C[0], LOOP_C[1], LOOP_R)
const GROUND = 20.85
// the track's height at x (sampled along the two cubics)
const bez = (q, t) => [0, 1].map(k => (1 - t) ** 3 * q[0][k] + 3 * (1 - t) ** 2 * t * q[1][k] + 3 * (1 - t) * t * t * q[2][k] + t ** 3 * q[3][k])
function yAt(x) {
  let best = null
  for (const q of [HILL, DIVE]) for (let i = 0; i <= 200; i++) {
    const p = bez(q, i / 200)
    if (!best || Math.abs(p[0] - x) < Math.abs(best[0] - x)) best = p
  }
  return best[1]
}
const SUPPORTS = [8.6].map(x => `M${p2(x, yAt(x) + 0.6)}V${GROUND}`).join('') +
  `M${p2(LOOP_C[0], LOOP_C[1] + LOOP_R + 0.6)}V${GROUND}M20.6 17.4V${GROUND}`
const BASE = `M3.2 ${GROUND}H20.9`
const CART = 'M6.75 3.55H10.45Q11.05 3.55 10.95 4.15L10.65 6.05Q10.6 6.4 10.25 6.4H6.95Q6.6 6.4 6.55 6.05L6.25 4.15Q6.15 3.55 6.75 3.55Z'

export default function render(icon) {
  const X = ctx(NAME, icon, 0.72, 12, 12.6)
  const { v, url, shade, shadeS, key, keyS, raised, raisedS, flat, line } = X
  return [
    ...X.head(3.5, 21, []),
    shadeS(SUPPORTS + BASE, 1.05),
    shadeS(TRACK + LOOP, 2),
    shade(CART),
    // supports and the ground rail, a shade deeper than the track
    keyS(SUPPORTS + BASE, 1.05, 'wm-k'),
    line(SUPPORTS + BASE, 1.05, url(3), 'wm-k'),
    line(SUPPORTS + BASE, 1.05, v('shadow'), 'wm-k', { 'stroke-opacity': 0.25 }),
    // the track: hill, dive and loop
    keyS(TRACK + LOOP, 2, 'wm-k'),
    ...raisedS(TRACK + LOOP, 2, url(3), 'wm-k'),
    // the cart on the crest
    key(CART, 'wm-s'),
    ...raised(CART, v('c2'), 'wm-s'),
    line('M7 4.3H10.2', 0.45, v('shine'), 'wm-shine', { 'stroke-opacity': 0.6 }),
    flat(circ(7.55, 6.55, 0.62) + circ(9.65, 6.55, 0.62), v('ink'), 'wm-s'),
  ]
}
