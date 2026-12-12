// forge/hand/dock/caravan.mjs — a touring caravan side on: a rounded light body with a coloured waist stripe, a deep
// window, a door, one wheel half hidden under the body and a tow hitch with a jockey wheel at the front. The generated
// glyph was cramped with a stray hitch line. Drawn on the 24 grid with the house tile, drop shadow and bottom lip.
import { squircle, D } from '../../styles/_dock-core.mjs'
import { colourway } from '../../styles/_dock-tune.mjs'

const r2 = n => +(+n).toFixed(2)
// a map from the 24 drawing grid onto the tile: uniform scale S about (cx0, cy0), landing on the tile centre
function ctx(NAME, cat, icon, S, cx0, cy0, over) {
  const C = { ...colourway(icon || { name: NAME, category: cat }), ...(over || {}) }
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
  const circ = (x, y, r, dy = 0) => ({ cx: fx(x), cy: fy(y, dy), r: r2(r * S) })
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
  // a raised filled shape: darker bottom lip under it, then the shape itself
  const raised = (d, fill, cls, extra = {}) => [
    ['path', { d: M(d, D.LIP), fill, class: cls, ...extra }],
    ['path', { d: M(d, D.LIP), fill: v('shadow'), 'fill-opacity': 0.3, class: cls, ...extra }],
    ['path', { d: M(d), fill, class: cls, ...extra }],
  ]
  // the glyph's soft shadow on the tile: filled shapes, and strokes of grid width w
  const shadow = d => ['path', { d: M(d, D.DROP), fill: v('shadow'), 'fill-opacity': 0.4, stroke: v('shadow'), 'stroke-opacity': 0.3, 'stroke-width': 0.7, 'stroke-linejoin': 'round', class: 'wm-shadow' }]
  const shadowLine = (d, w) => ['path', { d: M(d, D.DROP), stroke: v('shadow'), 'stroke-opacity': 0.4, 'stroke-width': r2(w * S + 0.7), 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: 'wm-shadow' }]
  // a stroke of grid width w
  const line = (d, w, stroke, cls, extra = {}) => ['path', { d: M(d), stroke, 'stroke-width': r2(w * S), 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: cls, ...extra }]
  return { C, id, url, v, stop, lin, fx, fy, M, circ, head, raised, shadow, shadowLine, line, S }
}
// a full circle on the grid as path data
const cp = (x, y, r) => `M${r2(x - r)} ${r2(y)}A${r} ${r} 0 1 1 ${r2(x + r)} ${r2(y)}A${r} ${r} 0 1 1 ${r2(x - r)} ${r2(y)}Z`
// a rounded rectangle on the grid as path data
const rr = (x0, y0, x1, y1, r) => `M${r2(x0 + r)} ${y0}H${r2(x1 - r)}A${r} ${r} 0 0 1 ${x1} ${r2(y0 + r)}V${r2(y1 - r)}A${r} ${r} 0 0 1 ${r2(x1 - r)} ${y1}H${r2(x0 + r)}A${r} ${r} 0 0 1 ${x0} ${r2(y1 - r)}V${r2(y0 + r)}A${r} ${r} 0 0 1 ${r2(x0 + r)} ${y0}Z`

const NAME = 'caravan'
const BODY = 'M5 5H12.25C15.75 5 18 7.6 18 11.25V14.75A1.75 1.75 0 0 1 16.25 16.5H3.75A1.75 1.75 0 0 1 2 14.75V8A3 3 0 0 1 5 5Z'
const WINDOW = rr(4, 7.5, 9.5, 11, 0.9)
const DOOR = rr(12, 8.25, 15.25, 16.5, 0.8)
const STRIPE = 'M2 12.5H12V13.75H2ZM15.25 12.5H18V13.75H15.25Z'
const HITCH = 'M17.75 14.75L21.5 16.25'
const JOCKEY = 'M20.5 16V18.5'
const WHEEL = [8, 16.5, 2.75]

export default function render(icon) {
  const X = ctx(NAME, 'maps', icon, 0.74, 11.9, 12.1)
  const { v, url, M } = X
  return [
    ...X.head(5, 16.5),
    X.shadow(BODY + cp(...WHEEL)), X.shadowLine(HITCH + JOCKEY, 1.2),
    // the hitch and jockey wheel, behind the body
    X.line(HITCH + JOCKEY, 1.2, v('ink'), 'wm-k', { 'stroke-opacity': 0.85 }),
    ['path', { d: M(cp(20.5, 19, 0.9)), fill: v('ink'), 'fill-opacity': 0.85, class: 'wm-k' }],
    ['path', { d: M(cp(21.6, 16.3, 0.85)), fill: v('c2'), class: 'wm-k' }],
    // the wheel, half under the body
    ['path', { d: M(cp(...WHEEL)), fill: v('ink'), 'fill-opacity': 0.9, class: 'wm-a' }],
    ['path', { d: M(cp(8, 16.5, 1.15)), fill: v('c2'), class: 'wm-a' }],
    ...X.raised(BODY, url(3), 'wm-k'),
    ['path', { d: M(STRIPE), fill: v('c2'), class: 'wm-k' }],
    ['path', { d: M(WINDOW), fill: v('shadow'), 'fill-opacity': 0.88, class: 'wm-k' }],
    ['path', { d: M(DOOR), fill: v('shadow'), 'fill-opacity': 0.3, class: 'wm-k' }],
    ['path', { d: M(rr(12.85, 9.25, 14.4, 11.5, 0.5)), fill: v('shadow'), 'fill-opacity': 0.88, class: 'wm-k' }],
    ['path', { d: M(cp(14.5, 13.1, 0.45)), fill: v('shadow'), 'fill-opacity': 0.88, class: 'wm-k' }],
  ]
}
