// forge/hand/dock/dholak.mjs — a side-on dholak: a light barrel with a big left head and a smaller right head as gold
// hoops, and one bold zigzag of rope lacing with tuning rings, on a pink tile so it never reads as the orange dhak; the
// generated glyph crosshatched a yellow barrel on a yellow tile. Drawn on the 24 grid with the house tile, shadow and lip.
import { WAYS } from '../../styles/_dock-tune.mjs'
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

const NAME = 'dholak'
const BODY = 'M5.2 6.3C9 4.5 15 4.9 18.8 7.6V16.4C15 19.1 9 19.5 5.2 17.7Z'
const LACE = 'M7.9 6.9L9.6 17.2L11.3 6.5L13 17.4L14.7 6.8L16.4 16.8'
const RINGS = [[9.6, 17.2], [13, 17.4], [16.4, 16.8]]

export default function render(icon) {
  const X = ctx(NAME, 'indian-festivals', icon, 0.76, 12, 12, WAYS.pink)
  const { v, url, M, circ, line } = X
  const headL = (dy = 0) => ['ellipse', { ...ell(X, 5.2, 12, 2.5, 5.7, dy) }]
  const headR = (dy = 0) => ['ellipse', { ...ell(X, 18.8, 12, 1.9, 4.4, dy) }]
  const sh = v('shadow')
  return [
    ...X.head(5.2, 18.8),
    X.drop(BODY + 'M5.2 6.3A2.5 5.7 0 0 0 5.2 17.7A2.5 5.7 0 0 0 5.2 6.3ZM18.8 7.6A1.9 4.4 0 0 1 18.8 16.4A1.9 4.4 0 0 1 18.8 7.6Z'),
    // the far (treble) head, half hidden behind the barrel
    [headR(D.LIP)[0], { ...headR(D.LIP)[1], fill: sh, 'fill-opacity': 0.55, class: 'wm-a' }],
    [headR()[0], { ...headR()[1], fill: v('c2'), class: 'wm-a' }],
    ...X.raised(BODY, url(3), 'wm-k'),
    // the rope lacing and its brass tuning rings
    line(LACE, sh, 0.85, 'wm-k'),
    ...RINGS.map(([x, y]) => ['circle', { ...circ(x, y - 0.6, 0.7), fill: v('c2'), stroke: sh, 'stroke-width': r2(0.5 * X.S), class: 'wm-k' }]),
    // the two heads: gold hoops with a darker skin inside, the left (bass) head bigger
    [headL(D.LIP)[0], { ...headL(D.LIP)[1], fill: sh, 'fill-opacity': 0.55, class: 'wm-a' }],
    [headL()[0], { ...headL()[1], fill: v('c2'), class: 'wm-a' }],
    ['ellipse', { ...ell(X, 5.2, 12, 1.55, 4.6), fill: url(3), class: 'wm-a' }],
  ]
}
// an upright ellipse on the grid
function ell(X, x, y, rx, ry, dy = 0) { const c = X.circ(x, y, 1, dy); return { cx: c.cx, cy: c.cy, rx: r2(rx * X.S), ry: r2(ry * X.S) } }
