// forge/hand/dock/tickets-plane.mjs — a boarding pass: a light ticket with a round notch in each side and a tear line by its
// stub, a second ticket in the warm second colour peeking out behind it, and one bold plane silhouette climbing to the upper
// right in the tile's own colour. The generated glyph was a scalloped ticket with a messy cut-out plane and stray dots.
// Drawn on the 24 grid with the house tile, shadow, keyline and lip.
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


const NAME = 'tickets-plane'
const ticket = (x0, x1, y0, y1) => {
  const r = 1.6, n = 2.05, ym = (y0 + y1) / 2
  return `M${p2(x0 + r, y0)}H${r2(x1 - r)}A${r} ${r} 0 0 1 ${p2(x1, y0 + r)}V${r2(ym - n)}A${n} ${n} 0 0 0 ${p2(x1, ym + n)}` +
    `V${r2(y1 - r)}A${r} ${r} 0 0 1 ${p2(x1 - r, y1)}H${r2(x0 + r)}A${r} ${r} 0 0 1 ${p2(x0, y1 - r)}V${r2(ym + n)}` +
    `A${n} ${n} 0 0 0 ${p2(x0, ym - n)}V${r2(y0 + r)}A${r} ${r} 0 0 1 ${p2(x0 + r, y0)}Z`
}
// the back ticket starts past the front one's left notch, so nothing of it shows inside the notch
const FRONT = ticket(2.75, 21.25, 6, 18.5), BACK = ticket(5, 21.95, 3.4, 15.9)
// the plane, seen from above, nose along +x, then turned to climb up and right and placed on the ticket
const HALF = [[6.2, 0], [5.1, -1], [1.7, -1], [-1.3, -5.7], [-2.85, -5.7], [-1.35, -1], [-3.85, -1], [-5, -3], [-6.05, -3], [-5.35, -0.55]]
const PLANE = (() => {
  const pts = [...HALF, ...HALF.slice(1).reverse().map(([x, y]) => [x, -y])]
  const a = -34 * Math.PI / 180, ca = Math.cos(a), sa = Math.sin(a), k = 0.9, cx = 10.2, cy = 12.3
  return poly(pts.map(([x, y]) => [cx + k * (x * ca - y * sa), cy + k * (x * sa + y * ca)]))
})()
const TEAR = [7.9, 10.6, 13.3, 16].map(y => `M17.4 ${y}V${r2(y + 1.3)}`).join('')

export default function render(icon) {
  const X = ctx(NAME, icon, 0.76, 12, 11.4)
  const { v, url, lin, stop, fx, fy, shade, key, raised, flat, line } = X
  return [
    ...X.head(3.4, 18.5, [
      // 4 the plane: the tile colour deepening to its shadow, a gem set in the ticket
      lin(4, fx(8), fy(7), fx(13), fy(17), [stop(0, 'c1'), stop(1, 'shadow')]),
    ]),
    shade(BACK + FRONT),
    key(BACK, 'wm-k'),
    ...raised(BACK, v('c2'), 'wm-k'),
    key(FRONT, 'wm-k'),
    ...raised(FRONT, url(3), 'wm-k'),
    line(TEAR, 0.7, v('shadow'), 'wm-k', { 'stroke-opacity': 0.45 }),
    flat(PLANE, url(4), 'wm-s', { stroke: url(4), 'stroke-width': 0.4, 'stroke-linejoin': 'round' }),
  ]
}
