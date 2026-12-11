// forge/hand/dock/poinsettia.mjs — a poinsettia seen from above: five long pointed bracts with deep veins alternating with
// five shorter ones, a cluster of yellow cyathia in the centre and two green leaves showing underneath, on the red tile;
// the generated glyph was a white star outline with no leaves or centre. Drawn on the 24 grid with the house tile.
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

const NAME = 'poinsettia'
// a pointed lens from the centre (12, 12) out to length L at angle a (degrees), half-width w
function bract(a, L, w, r0 = 0) {
  const c = Math.cos(a * Math.PI / 180), s = Math.sin(a * Math.PI / 180)
  const p = (u, t) => `${r2(12 + u * c - t * s)} ${r2(12 + u * s + t * c)}`
  return `M${p(r0, 0)}C${p(L * 0.3, -w)} ${p(L * 0.72, -w * 0.75)} ${p(L, 0)}C${p(L * 0.72, w * 0.75)} ${p(L * 0.3, w)} ${p(r0, 0)}Z`
}
const ray = (a, u0, u1) => {
  const c = Math.cos(a * Math.PI / 180), s = Math.sin(a * Math.PI / 180)
  return `M${r2(12 + u0 * c)} ${r2(12 + u0 * s)}L${r2(12 + u1 * c)} ${r2(12 + u1 * s)}`
}
const BIG = [-90, -18, 54, 126, 198]
const SMALL = BIG.map(a => a + 36)
const LEAVES = bract(162, 10.4, 3.1, 4) + bract(18, 10.4, 3.1, 4)
const BRACTS_BIG = BIG.map(a => bract(a, 9.2, 3.3)).join('')
const BRACTS_SMALL = SMALL.map(a => bract(a, 6.4, 2.6)).join('')
const VEINS = BIG.map(a => ray(a, 3.2, 7.4)).join('')
const LEAF_VEINS = ray(162, 6.6, 9.4) + ray(18, 6.6, 9.4)
const BUDS = [[12, 12], [12, 10.5], [13.43, 11.54], [12.88, 13.21], [11.12, 13.21], [10.57, 11.54]]

export default function render(icon) {
  const X = ctx(NAME, 'christmas', icon, 0.78, 12, 12.2, { c4: '#2FA35A', c3: '#FFD23F' })
  const { v, url, M, circ, line } = X
  const sh = v('shadow')
  return [
    ...X.head(2.8, 21.2),
    X.drop(LEAVES + BRACTS_BIG + BRACTS_SMALL),
    // the green leaves underneath
    ...X.raised(LEAVES, v('c4'), 'wm-k'),
    line(LEAF_VEINS, v('ink'), 0.55, 'wm-k', { 'stroke-opacity': 0.35 }),
    // the short bracts, a shade deeper, then the long ones with their veins
    ...X.raised(BRACTS_SMALL, url(3), 'wm-k'),
    ['path', { d: M(BRACTS_SMALL), fill: sh, 'fill-opacity': 0.16, class: 'wm-k' }],
    ...X.raised(BRACTS_BIG, url(3), 'wm-k'),
    line(VEINS, v('c1'), 0.6, 'wm-k', { 'stroke-opacity': 0.8 }),
    // the yellow cyathia in the centre
    ['circle', { ...circ(12, 12, 2.7), fill: sh, 'fill-opacity': 0.9, class: 'wm-s' }],
    ...BUDS.map(([x, y]) => ['circle', { ...circ(x, y, 0.82), fill: v('c3'), class: 'wm-s' }]),
  ]
}
