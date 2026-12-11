// forge/hand/dock/pinata.mjs — a donkey pinata hanging on its rope: a rounded light body with a neck, a head with two
// tall ears, four legs, and bright fringe bands across the body in the second, accent and spare colours. The generated
// glyph was a blocky llama with a stick and no visible bands. Drawn on the 24 grid with the house tile, shadow and lip.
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

const NAME = 'pinata'
const BODY = 'M5.25 8.75H12.5V6A1.75 1.75 0 0 1 14.25 4.25H18.75A1.75 1.75 0 0 1 20.5 6V6.75A1.75 1.75 0 0 1 18.75 8.5H15.75V14A1.75 1.75 0 0 1 14 15.75H5.25A1.75 1.75 0 0 1 3.5 14V10.5A1.75 1.75 0 0 1 5.25 8.75Z'
const EARS = rr(13, 1.25, 14.5, 5, 0.75) + rr(15.25, 1.75, 16.75, 5, 0.75)
const LEGS = rr(4.5, 14.5, 7.25, 19.5, 0.8) + rr(11.75, 14.5, 14.5, 19.5, 0.8)
const ROPE = 'M9 0V8.75'
const TAIL = 'M3.75 10.5L2.25 13.25'
const BANDS = [['c2', 10.25], ['accent', 11.75], ['c4', 13.25]]

export default function render(icon) {
  const X = ctx(NAME, 'objects', icon, 0.78, 11.5, 10.4)
  const { v, url, M } = X
  return [
    ...X.head(1.25, 19.5),
    X.shadow(BODY + EARS + LEGS), X.shadowLine(TAIL, 1.1),
    // the rope it hangs from
    X.line(ROPE, 0.9, v('ink'), 'wm-a', { 'stroke-opacity': 0.8, 'stroke-linecap': 'butt' }),
    X.line(TAIL, 1.1, v('c2'), 'wm-k'),
    ...X.raised(EARS + LEGS, url(3), 'wm-k'),
    ...X.raised(BODY, url(3), 'wm-k'),
    // the fringe bands across the body and the hooves
    ...BANDS.map(([role, y]) => ['path', { d: M(`M3.5 ${y}H15.75V${y + 1.05}H3.5Z`), fill: v(role), class: 'wm-k' }]),
    ['path', { d: M('M4.5 18.25H7.25V19.5H4.5ZM11.75 18.25H14.5V19.5H11.75Z'), fill: v('accent'), class: 'wm-k' }],
    ['path', { d: M('M14 5.6H20.5V6.7H14Z'), fill: v('c2'), class: 'wm-k' }],
    ['path', { d: M(cp(17.5, 7.5, 0.6)), fill: v('ink'), 'fill-opacity': 0.88, class: 'wm-k' }],
    ['path', { d: M(cp(9, 8.75, 0.75)), fill: v('ink'), 'fill-opacity': 0.8, class: 'wm-a' }],
  ]
}
