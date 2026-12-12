// forge/hand/dock/ant.mjs — a side-view ant walking right: three distinct round segments (a big abdomen, a small thorax,
// a round head) on a thin waist, six short jointed legs (the far three a shade deeper), two bent antennae and a dark eye.
// The generated glyph was a scribbly cluster of blobs. Drawn on the 24 grid with the house tile, shadow, keyline and lip.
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


const NAME = 'ant'
const ABD = ell(6.5, 12.55, 3.95, 3.1)
const THX = ell(13.05, 11.9, 1.95, 1.6)
const HEAD = circ(18.3, 10.5, 2.5)
const WAIST = 'M6.5 12.55L13.05 11.9L18.3 10.5'
const LEGS = 'M12.4 13.1L10.4 14.7L9.6 17.75M13.1 13.4L13.6 15.4L13.9 17.75M13.8 13L16.6 14.5L18.1 17.75'
const BACK = 'M12.2 12.7L8.6 14.3L7.4 17.3M12.9 13L12.05 15.2L11.75 17.5M13.6 12.8L15.25 14.9L15.95 17.4'
const ANT = 'M17.95 8.35C17.75 6.7 16.75 5.45 15.25 4.85M19.25 8.45C19.75 6.8 20.75 5.85 22 5.5'

export default function render(icon) {
  const X = ctx(NAME, icon, 0.78, 12.6, 12.2)
  const { v, url, shade, shadeS, key, keyS, raised, raisedS, flat, line } = X
  const parts = ABD + THX + HEAD
  return [
    ...X.head(4.8, 19.3, []),
    shadeS(BACK + LEGS + WAIST, 1.25),
    shadeS(ANT, 1),
    shade(parts),
    // the far legs, a shade deeper, behind
    keyS(BACK, 1.1, 'wm-k'),
    line(BACK, 1.1, url(3), 'wm-k'),
    line(BACK, 1.1, v('shadow'), 'wm-k', { 'stroke-opacity': 0.4 }),
    // the antennae (they twitch)
    keyS(ANT, 1, 'wm-a'),
    line(ANT, 1, url(3), 'wm-a'),
    // the near legs, the waist and the three segments
    keyS(LEGS + WAIST, 1.25, 'wm-k'),
    key(parts, 'wm-k'),
    ...raisedS(LEGS + WAIST, 1.25, url(3), 'wm-k'),
    ...raised(parts, url(3), 'wm-k'),
    flat(circ(19.35, 9.95, 0.62), v('ink'), 'wm-k'),
    flat(circ(19.55, 9.75, 0.2), v('shine'), 'wm-shine'),
  ]
}
