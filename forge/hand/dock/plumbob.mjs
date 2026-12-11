// forge/hand/dock/plumbob.mjs — a floating faceted crystal: a tall slim double pyramid (the upper pyramid taller), seen a
// little turned so a centre ridge splits a lit lime left face from a deep green right face, a lighter girdle where the
// halves meet, a thin lit edge and one twinkle. Vivid green by default (c2 lime, c4 mid, c3 deep), every colour a role.
// Drawn on the 24 grid with the house tile, drop shadow and keyline.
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


const NAME = 'plumbob'
const T = [12, 1.25], B = [12, 22.75]          // the two points
const L = [6.6, 13.4], R = [17.4, 13.4]         // girdle ends
const F = [10.9, 14.5]                          // girdle front (the ridge meets it a hair left of centre: the turn)
const GEM = poly([T, R, B, L])
const UL = poly([T, F, L]), UR = poly([T, R, F]), LL = poly([L, F, B]), LR = poly([F, R, B])
const GIRDLE = `M${p2(...L)}L${p2(...F)}L${p2(...R)}`
const EDGE = `M${p2(T[0] - 0.35, T[1] + 1.6)}L${p2(L[0] + 0.85, L[1] - 0.85)}`
const RIM = `M${p2(...T)}L${p2(...R)}L${p2(...B)}`
const RIDGE = `M${p2(T[0] - 0.1, T[1] + 2)}L${p2(F[0] + 0.05, F[1] - 2.2)}`
const star = (x, y, r) => `M${p2(x, y - r)}Q${p2(x + 0.18 * r, y - 0.18 * r)} ${p2(x + r, y)}Q${p2(x + 0.18 * r, y + 0.18 * r)} ${p2(x, y + r)}Q${p2(x - 0.18 * r, y + 0.18 * r)} ${p2(x - r, y)}Q${p2(x - 0.18 * r, y - 0.18 * r)} ${p2(x, y - r)}Z`

export default function render(icon) {
  const C0 = { ...WAYS.night, c2: '#C9F55C', c3: '#0B7A2A', c4: '#3FCB56', tint: '#E6FBD8', shine: '#FFFFFF' }
  const X = ctx(NAME, icon, 0.74, 12, 12, C0)
  const { v, url, lin, stop, fx, fy, shade, key, flat, line } = X
  return [
    ...X.head(1.25, 22.75, [
      // 4 the lit face: near-white at the point, lime toward the girdle
      lin(4, fx(10), fy(2), fx(9), fy(14), [stop(0, 'shine'), stop(0.55, 'c2')]),
      // 5 the right upper face: mid green deepening toward the girdle
      lin(5, fx(13), fy(2), fx(15), fy(14), [stop(0, 'c4'), stop(0.7, 'c3')]),
      // 6 the left lower face: lime-green into mid green
      lin(6, fx(9), fy(13.5), fx(11), fy(22), [stop(0, 'c2'), stop(1, 'c4')]),
      // 7 the right lower face: the deep green into its shadow
      lin(7, fx(14), fy(13.5), fx(12), fy(22), [stop(0, 'c3'), stop(1, 'c3', 0.85)]),
    ]),
    shade(GEM),
    key(GEM, 'wm-k'),
    flat(GEM, url(7), 'wm-k'),
    flat(UL, url(4), 'wm-k', { stroke: url(4), 'stroke-width': 0.15, 'stroke-linejoin': 'round' }),
    flat(UR, url(5), 'wm-k', { stroke: url(5), 'stroke-width': 0.15, 'stroke-linejoin': 'round' }),
    flat(LL, url(6), 'wm-k', { stroke: url(6), 'stroke-width': 0.15, 'stroke-linejoin': 'round' }),
    flat(LR, url(7), 'wm-k', { stroke: url(7), 'stroke-width': 0.15, 'stroke-linejoin': 'round' }),
    // a faint lime rim down the shadow side, so the dark faces keep their edge on a deep tile
    line(RIM, 0.3, v('c2'), 'wm-shine', { 'stroke-opacity': 0.45 }),
    // the girdle: a lit band where the halves meet
    line(GIRDLE, 0.55, v('shine'), 'wm-shine', { 'stroke-opacity': 0.75 }),
    // a thin lit edge down the left face and along the ridge
    line(EDGE, 0.5, v('shine'), 'wm-shine', { 'stroke-opacity': 0.9 }),
    line(RIDGE, 0.35, v('shine'), 'wm-shine', { 'stroke-opacity': 0.55 }),
    // one twinkle beside it
    flat(star(18.6, 5.2, 1.9), v('shine'), 'wm-deco', { 'fill-opacity': 0.9 }),
  ]
}
