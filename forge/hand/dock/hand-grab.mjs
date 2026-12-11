// forge/hand/dock/hand-grab.mjs — a closed fist seen from the front: four rounded finger bumps across the top with deep
// creases between them and the thumb wrapped across the front. The generated glyph was a lumpy mitten with thin slits.
// Drawn on the 24 grid with the house tile, drop shadow and bottom lip.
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

const NAME = 'hand-grab'
// fingers: [x0, x1, top]
const F = [[4, 7.75, 6.25], [7.75, 11.5, 5], [11.5, 15.25, 5.5], [15.25, 19, 7]]
const fing = ([a, b, t]) => { const r = r2((b - a) / 2); return `M${a} 13V${r2(t + r)}A${r} ${r} 0 0 1 ${b} ${r2(t + r)}V13Z` }
const FIST = F.map(fing).join('') + rr(4, 10, 19, 20, 3.25)
const CREASES = 'M7.75 8.25V11.5M11.5 7.25V11.5M15.25 8.5V11.5'
const THUMB = 'M4.6 12.2C6.5 11.6 10 11.4 13.6 11.6A1.9 1.9 0 0 1 15.4 13.5A1.9 1.9 0 0 1 13.5 15.4H8.75C6.6 15.4 5 14.5 4.25 13.1A.65 .65 0 0 1 4.6 12.2Z'
const NAIL = 'M12.6 12.35H13.55A1.15 1.15 0 0 1 13.55 14.65H12.6Z'

export default function render(icon) {
  const X = ctx(NAME, 'actions', icon, 0.76, 11.5, 12.5)
  const { v, url, M } = X
  return [
    ...X.head(5, 20),
    X.shadow(FIST),
    ...X.raised(FIST, url(3), 'wm-k'),
    X.line(CREASES, 0.75, v('shadow'), 'wm-k', { 'stroke-opacity': 0.55 }),
    // the thumb across the front, set off by a soft dark edge
    ['path', { d: M(THUMB, D.LIP + 0.1), fill: v('shadow'), 'fill-opacity': 0.5, class: 'wm-k' }],
    ['path', { d: M(THUMB), fill: url(3), stroke: v('shadow'), 'stroke-opacity': 0.5, 'stroke-width': 0.4, class: 'wm-k' }],
    ['path', { d: M(NAIL), fill: v('shadow'), 'fill-opacity': 0.18, class: 'wm-k' }],
  ]
}
