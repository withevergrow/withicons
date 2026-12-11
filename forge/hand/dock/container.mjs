// forge/hand/dock/container.mjs — a shipping container in perspective, in the orange second material: a long corrugated
// side, a darker door end with two locking bars, a lighter roof and dark corner castings, on the graphite tile; the
// generated glyph was a grey box with a few bars that read as a crate or radiator. Drawn on the 24 grid.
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

const NAME = 'container'
const SIDE = 'M2.8 9.6H15.2V18.6H2.8Z'
const END = 'M15.2 9.6L20.8 6.4V15.4L15.2 18.6Z'
const ROOF = 'M2.8 9.6L8.4 6.4H20.8L15.2 9.6Z'
const ALL = 'M2.8 9.6L8.4 6.4H20.8V15.4L15.2 18.6H2.8Z'
const RIBS = [4.85, 6.9, 8.95, 11, 13.05].map(x => `M${x} 10.9V17.3`).join('')
const BARS = 'M17 9.6V16.6M19 8.5V15.5'
const CAST = [[2.8, 9.6], [15.2, 9.6], [2.8, 18.6], [15.2, 18.6], [20.8, 6.4], [20.8, 15.4]]

export default function render(icon) {
  const X = ctx(NAME, 'development', icon, 0.8, 11.8, 12.5)
  const { v, M, line } = X
  const sh = v('shadow'), ink = v('ink')
  const sq = ([x, y]) => `M${r2(x - 0.7)} ${r2(y - 0.6)}H${r2(x + 0.7)}V${r2(y + 0.6)}H${r2(x - 0.7)}Z`
  return [
    ...X.head(6.4, 18.6),
    X.drop(ALL),
    ...X.raised(ALL, v('c2'), 'wm-k', { 'stroke-linejoin': 'round' }),
    // the roof in the light, the door end in the shade
    ['path', { d: M(ROOF), fill: v('shine'), 'fill-opacity': 0.4, class: 'wm-k' }],
    ['path', { d: M(END), fill: ink, 'fill-opacity': 0.24, class: 'wm-a' }],
    ['path', { d: M(SIDE), fill: v('shine'), 'fill-opacity': 0.08, class: 'wm-k' }],
    // the corrugation on the side and the locking bars on the doors
    line(RIBS, ink, 0.9, 'wm-k', { 'stroke-opacity': 0.4 }),
    line(BARS, ink, 0.75, 'wm-a', { 'stroke-opacity': 0.55 }),
    line('M18 8.9V16.1', ink, 0.35, 'wm-a', { 'stroke-opacity': 0.45 }),
    // the edges and the corner castings
    ['path', { d: M('M2.8 9.6H15.2L20.8 6.4M15.2 9.6V18.6'), stroke: v('shine'), 'stroke-opacity': 0.5, 'stroke-width': r2(0.35 * X.S), 'stroke-linejoin': 'round', class: 'wm-k' }],
    ['path', { d: M(CAST.map(sq).join('')), fill: ink, 'fill-opacity': 0.75, class: 'wm-k' }],
  ]
}
