// forge/hand/dock/snowboard.mjs — a snowboard seen from above, standing tall with a slight lean: a long light deck with a
// gentle sidecut and wide rounded nose and tail, two bindings in the second colour with dark straps, a chevron on the nose
// and two snow twinkles. The generated glyph was a diagonal pill with two dots (it read as a plaster). Drawn on the 24 grid
// with the house tile, shadow, keyline and lip.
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


const NAME = 'snowboard'
// the board in its own frame (x across, y along; nose up), then leaned and placed
const LEAN = 24, AT = [12, 12]
const ca = Math.cos(LEAN * Math.PI / 180), sa = Math.sin(LEAN * Math.PI / 180)
const tp = (x, y) => p2(AT[0] + x * ca - y * sa, AT[1] + x * sa + y * ca)
function tr(d) {
  const t = d.match(/[A-Za-z]|-?\d*\.?\d+/g)
  let out = '', i = 0, c = ''
  const pt = () => { const x = +t[i++], y = +t[i++]; return tp(x, y) }
  while (i < t.length) {
    if (/[A-Za-z]/.test(t[i])) { c = t[i++]; out += c; if (c === 'Z') continue }
    const n = c === 'C' ? 3 : c === 'Q' ? 2 : 1
    out += Array.from({ length: n }, pt).join(' ') + ' '
  }
  return out.replace(/ ([A-Z])/g, '$1').trim()
}
const BOARD = tr('M-2.95 -7Q-2 0 -2.95 7C-2.95 9.85 2.95 9.85 2.95 7Q2 0 2.95 -7C2.95 -9.85 -2.95 -9.85 -2.95 -7Z')
const rr = (x0, y0, x1, y1, r) => `M${x0 + r} ${y0}L${x1 - r} ${y0}Q${x1} ${y0} ${x1} ${y0 + r}L${x1} ${y1 - r}Q${x1} ${y1} ${x1 - r} ${y1}L${x0 + r} ${y1}Q${x0} ${y1} ${x0} ${y1 - r}L${x0} ${y0 + r}Q${x0} ${y0} ${x0 + r} ${y0}Z`
const BINDINGS = tr(rr(-1.95, -4.75, 1.95, -2.35, 0.7)) + tr(rr(-1.95, 2.35, 1.95, 4.75, 0.7))
const STRAPS = tr('M-1.95 -3.55L1.95 -3.55') + tr('M-1.95 3.55L1.95 3.55')
const CHEVRON = tr('M-1.6 -6.2L0 -7.5L1.6 -6.2')
const star = (x, y, r) => `M${p2(x, y - r)}Q${p2(x + 0.18 * r, y - 0.18 * r)} ${p2(x + r, y)}Q${p2(x + 0.18 * r, y + 0.18 * r)} ${p2(x, y + r)}Q${p2(x - 0.18 * r, y + 0.18 * r)} ${p2(x - r, y)}Q${p2(x - 0.18 * r, y - 0.18 * r)} ${p2(x, y - r)}Z`

export default function render(icon) {
  const X = ctx(NAME, icon, 0.8, 12, 12)
  const { v, url, shade, key, raised, flat, line } = X
  return [
    ...X.head(3, 21, []),
    shade(BOARD),
    key(BOARD, 'wm-k'),
    ...raised(BOARD, url(3), 'wm-k'),
    line(CHEVRON, 0.9, v('c1'), 'wm-k'),
    key(BINDINGS, 'wm-a'),
    ...raised(BINDINGS, v('c2'), 'wm-a'),
    line(STRAPS, 0.8, v('shadow'), 'wm-a', { 'stroke-opacity': 0.65, 'stroke-linecap': 'butt' }),
    flat(star(5.4, 6.4, 1.7), v('shine'), 'wm-deco', { 'fill-opacity': 0.9 }),
    flat(star(18.9, 18, 1.2), v('shine'), 'wm-deco', { 'fill-opacity': 0.75 }),
  ]
}
