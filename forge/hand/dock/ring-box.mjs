// forge/hand/dock/ring-box.mjs — an open ring box: the lid swung up behind with its deep velvet lining, the light box
// below with a cream cushion and slit, and a gold ring standing in the slit with a bright faceted gem on top, so band and
// gem read against the dark lining; the generated glyph was a tiny pink outline on a pink box. Drawn on the 24 grid.
import { squircle, D } from '../../styles/_dock-core.mjs'
import { colourway } from '../../styles/_dock-tune.mjs'

const r2 = n => +(+n).toFixed(2)
// a map from the 24 drawing grid onto the tile: uniform scale S (and an optional turn of rot degrees) about (cx0, cy0),
// landing on the tile centre; H and V become L, so turned drawings stay exact
function ctx(NAME, cat, icon, S, cx0, cy0, over, rot = 0) {
  const C = { ...colourway(icon || { name: NAME, category: cat }), ...(over || {}) }
  const id = n => `wg-dock-${NAME}-${n}`, url = n => `url(#${id(n)})`
  const v = role => `var(--with-dock-${role}, ${C[role]})`
  const stop = (offset, role, op) => ['stop', op == null ? { offset, 'stop-color': v(role) } : { offset, 'stop-color': v(role), 'stop-opacity': op }]
  const lin = (n, x1, y1, x2, y2, stops) => ['linearGradient', { id: id(n), x1, y1, x2, y2, gradientUnits: 'userSpaceOnUse' }, stops]
  const ca = Math.cos(rot * Math.PI / 180), sa = Math.sin(rot * Math.PI / 180)
  const P = (x, y, dy = 0) => { const a = x - cx0, b = y - cy0; return [r2(12 + (a * ca - b * sa) * S), r2(D.CY + (a * sa + b * ca) * S + dy)] }
  const fy = (y, dy = 0) => P(cx0, y, dy)[1]
  function M(d, dy = 0) {
    const t = d.match(/[A-Za-z]|-?\d*\.?\d+/g)
    let out = '', i = 0, c = '', x = 0, y = 0
    const n = () => +t[i++]
    const pt = () => { x = n(); y = n(); return P(x, y, dy).join(' ') + ' ' }
    while (i < t.length) {
      if (/[A-Za-z]/.test(t[i])) { c = t[i++]; if (c === 'Z') { out += 'Z'; continue } if (c !== 'H' && c !== 'V') out += c }
      if (c === 'M' || c === 'L') out += pt()
      else if (c === 'H') { x = n(); out += 'L' + P(x, y, dy).join(' ') + ' ' }
      else if (c === 'V') { y = n(); out += 'L' + P(x, y, dy).join(' ') + ' ' }
      else if (c === 'Q') out += pt() + pt()
      else if (c === 'C') out += pt() + pt() + pt()
      else if (c === 'A') { const rx = n(), ry = n(), xr = n(), la = n(), sw = n(); out += `${r2(rx * S)} ${r2(ry * S)} ${r2(xr + rot)} ${la} ${sw} ` + pt() }
      else i++
    }
    return out.replace(/ ([A-Z])/g, '$1').trim()
  }
  const circ = (x, y, r, dy = 0) => { const [cx, cy] = P(x, y, dy); return { cx, cy, r: r2(r * S) } }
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
  // the soft drop shadow of a shape on the tile
  const drop = (d, cls = 'wm-shadow') => ['path', { d: M(d, D.DROP), fill: v('shadow'), 'fill-opacity': 0.4, stroke: v('shadow'), 'stroke-opacity': 0.3, 'stroke-width': 0.7, 'stroke-linejoin': 'round', class: cls }]
  // a raised filled shape: darker bottom lip under it, then the shape itself
  const raised = (d, fill, cls, extra = {}) => [
    ['path', { d: M(d, D.LIP), fill, class: cls, ...extra }],
    ['path', { d: M(d, D.LIP), fill: v('shadow'), 'fill-opacity': 0.3, class: cls, ...extra }],
    ['path', { d: M(d), fill, class: cls, ...extra }],
  ]
  // a round-capped stroke on the grid (width w in grid units)
  const line = (d, paint, w, cls, extra = {}) => ['path', { d: M(d, extra.dy || 0), stroke: paint, 'stroke-width': r2(w * S), 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: cls, ...Object.fromEntries(Object.entries(extra).filter(([k]) => k !== 'dy')) }]
  return { C, id, url, v, stop, lin, P, fy, M, circ, head, drop, raised, line, S }
}

const NAME = 'ring-box'
const rr = (x0, y0, x1, y1, r) => `M${r2(x0 + r)} ${y0}H${r2(x1 - r)}A${r} ${r} 0 0 1 ${x1} ${r2(y0 + r)}V${r2(y1 - r)}A${r} ${r} 0 0 1 ${r2(x1 - r)} ${y1}` +
  `H${r2(x0 + r)}A${r} ${r} 0 0 1 ${x0} ${r2(y1 - r)}V${r2(y0 + r)}A${r} ${r} 0 0 1 ${r2(x0 + r)} ${y0}Z`
const LID = rr(4.6, 3, 19.4, 12.4, 2)
const LINING = rr(6, 4.4, 18, 12.4, 1.2)
const BOX = 'M3.8 12H20.2V18.6A2 2 0 0 1 18.2 20.6H5.8A2 2 0 0 1 3.8 18.6Z'
const CUSHION = rr(5.2, 12.6, 18.8, 15.6, 1.2)
const SEAM = 'M3.8 17.2H20.2'
// the ring: a band (an elliptical loop) whose lower part sinks into the cushion slit
const BAND = 'M12 6.6C14.6 6.6 16.2 8.7 16.2 10.9C16.2 13.1 14.4 14.4 12 14.4C9.6 14.4 7.8 13.1 7.8 10.9C7.8 8.7 9.4 6.6 12 6.6Z' +
  'M12 8.2C10.4 8.2 9.5 9.4 9.5 10.8C9.5 12.2 10.6 12.9 12 12.9C13.4 12.9 14.5 12.2 14.5 10.8C14.5 9.4 13.6 8.2 12 8.2Z'
const GEM = 'M10.1 5.1L11 3.9H13L13.9 5.1L12 7.6Z'
const FACETS = 'M10.1 5.1H13.9M11 3.9L11.6 5.1L12 7.6M13 3.9L12.4 5.1L12 7.6'

export default function render(icon) {
  const X = ctx(NAME, 'valentines', icon, 0.84, 12, 12.1, { c3: '#9BE7FF' })
  const { v, url, M, line } = X
  const sh = v('shadow')
  return [
    ...X.head(3, 20.6),
    X.drop(LID + BOX),
    // the lid, open behind, with its deep lining
    ...X.raised(LID, url(3), 'wm-k'),
    ['path', { d: M(LINING), fill: sh, 'fill-opacity': 0.92, class: 'wm-k' }],
    // the ring band: gold, with the lining showing through the hole
    ['path', { d: M(BAND, D.LIP), fill: sh, 'fill-rule': 'evenodd', class: 'wm-a' }],
    ['path', { d: M(BAND), fill: v('c2'), 'fill-rule': 'evenodd', class: 'wm-a' }],
    line('M9 9.4C9.6 8.2 10.6 7.6 11.6 7.5', v('shine'), 0.55, 'wm-shine', { 'stroke-opacity': 0.75 }),
    // the box and its cream cushion over the bottom of the band
    ...X.raised(BOX, url(3), 'wm-k'),
    ['path', { d: M(SEAM), stroke: sh, 'stroke-opacity': 0.35, 'stroke-width': r2(0.6 * X.S), class: 'wm-k' }],
    ['path', { d: M(CUSHION), fill: v('tint'), class: 'wm-k' }],
    ['path', { d: M(CUSHION), fill: sh, 'fill-opacity': 0.12, class: 'wm-k' }],
    line('M7.2 14.1H16.8', sh, 0.85, 'wm-k', { 'stroke-opacity': 0.7 }),
    // the gem on top of the band
    ['path', { d: M(GEM, D.LIP), fill: sh, 'stroke-linejoin': 'round', class: 'wm-s' }],
    ['path', { d: M(GEM), fill: v('c3'), stroke: v('c3'), 'stroke-width': r2(0.3 * X.S), 'stroke-linejoin': 'round', class: 'wm-s' }],
    ['path', { d: M(FACETS), stroke: v('shine'), 'stroke-opacity': 0.85, 'stroke-width': r2(0.35 * X.S), 'stroke-linejoin': 'round', class: 'wm-s' }],
  ]
}
