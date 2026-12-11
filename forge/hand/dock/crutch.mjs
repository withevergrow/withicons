// forge/hand/dock/crutch.mjs — an underarm crutch leaning on the diagonal: a padded arm rest on top, two light rails
// that close into one leg, a handgrip across the rails, adjustment holes and a dark rubber tip at the foot. The generated
// glyph was a short T-top with a blob that read as a medal or key. Drawn upright on the 24 grid, then turned 30 degrees.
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

const NAME = 'crutch'
const ANG = 30 * Math.PI / 180, ca = Math.cos(ANG), sa = Math.sin(ANG)
// turn absolute path data (M L H V A Z, circular arcs) about the grid centre
function rot(d) {
  const t = d.match(/[A-Za-z]|-?\d*\.?\d+/g)
  let out = '', i = 0, c = '', x = 0, y = 0
  const n = () => +t[i++]
  const p = (px, py) => { x = px; y = py; const dx = px - 12, dy = py - 12; return `${r2(12 + dx * ca - dy * sa)} ${r2(12 + dx * sa + dy * ca)}` }
  while (i < t.length) {
    if (/[A-Za-z]/.test(t[i])) { c = t[i++]; if (c === 'Z') { out += 'Z'; continue } }
    if (c === 'M') out += 'M' + p(n(), n())
    else if (c === 'L') out += 'L' + p(n(), n())
    else if (c === 'H') out += 'L' + p(n(), y)
    else if (c === 'V') out += 'L' + p(x, n())
    else if (c === 'A') { const a = [n(), n(), n(), n(), n()]; out += `A${a.join(' ')} ` + p(n(), n()) }
    else i++
  }
  return out
}
// upright: the arm pad, the two rails closing into the leg, the grip across them, the rubber tip
const PAD = rot(rr(8.25, 2, 15.75, 4.5, 1.25))
const RAILS = rot('M9.9 4L12 14.75M14.1 4L12 14.75')
const LEG = rot(rr(11.1, 14, 12.9, 19.5, 0.9))
const GRIP = rot(rr(9.5, 9.1, 14.5, 11.1, 1))
const TIP = rot(rr(10.5, 18.6, 13.5, 22, 1.2))
const HOLES = rot(cp(12, 15.9, 0.42) + cp(12, 17.4, 0.42))

export default function render(icon) {
  const X = ctx(NAME, 'health', icon, 0.8, 12, 12)
  const { v, url, M } = X
  return [
    ...X.head(2, 22),
    X.shadow(PAD + LEG + GRIP + TIP), X.shadowLine(RAILS, 1.5),
    ['path', { d: M(RAILS, D.LIP), stroke: v('shadow'), 'stroke-opacity': 0.3, 'stroke-width': r2(1.5 * X.S), 'stroke-linecap': 'round', class: 'wm-k' }],
    X.line(RAILS, 1.5, url(3), 'wm-k'),
    ...X.raised(LEG, url(3), 'wm-k'),
    ['path', { d: M(HOLES), fill: v('shadow'), 'fill-opacity': 0.6, class: 'wm-k' }],
    ...X.raised(GRIP, v('c2'), 'wm-a'),
    ...X.raised(PAD, v('c2'), 'wm-a'),
    ...X.raised(TIP, v('ink'), 'wm-a', { 'fill-opacity': 0.85 }),
  ]
}
