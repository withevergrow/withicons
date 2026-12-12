// forge/hand/dock/cable.mjs — a charging cable as one bold S-curve in the light glyph material with two large heads: a
// USB-A plug (gold shell with two slots) at the top-left and a two-prong plug at the bottom-right; the generated glyph was
// a tangled loop with minuscule plugs. Drawn on the 24 grid with the house tile, drop shadow and bottom lip.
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

const NAME = 'cable'
const rr = (x0, y0, x1, y1, r) => `M${r2(x0 + r)} ${y0}H${r2(x1 - r)}A${r} ${r} 0 0 1 ${x1} ${r2(y0 + r)}V${r2(y1 - r)}A${r} ${r} 0 0 1 ${r2(x1 - r)} ${y1}` +
  `H${r2(x0 + r)}A${r} ${r} 0 0 1 ${x0} ${r2(y1 - r)}V${r2(y0 + r)}A${r} ${r} 0 0 1 ${r2(x0 + r)} ${y0}Z`
const CORD = 'M7 12.5V13.5C7 17.6 12 17.6 12 12C12 6.4 17 6.4 17 10.5V11.5'
// USB-A: shell (metal), body, neck
const USB_TIP = rr(5.1, 2.6, 8.9, 6.6, 0.4)
const USB_BODY = rr(4.4, 6.2, 9.6, 11.2, 1.1)
const USB_NECK = rr(5.9, 10.8, 8.1, 12.8, 0.5)
const SLOTS = rr(5.9, 3.7, 6.9, 4.7, 0.15) + rr(7.1, 3.7, 8.1, 4.7, 0.15)
// the plug: neck, rounded body, two prongs
const PLUG_NECK = rr(15.9, 11.2, 18.1, 13.2, 0.5)
const PLUG_BODY = 'M14.2 12.8H19.8V15.6A2.6 2.6 0 0 1 17.2 18.2H16.8A2.6 2.6 0 0 1 14.2 15.6Z'
const PRONGS = rr(15.1, 17.8, 16.1, 21.3, 0.45) + rr(17.9, 17.8, 18.9, 21.3, 0.45)

export default function render(icon) {
  const X = ctx(NAME, 'devices', icon, 0.84, 12.1, 11.95)
  const { v, url, M, line } = X
  const sh = v('shadow')
  const ALL = USB_TIP + USB_BODY + PLUG_BODY + PRONGS
  return [
    ...X.head(2.6, 21.3),
    X.drop(ALL),
    line(CORD, sh, 2.3, 'wm-shadow', { dy: D.DROP, 'stroke-opacity': 0.4 }),
    // the cord
    line(CORD, sh, 1.9, 'wm-k', { dy: D.LIP, 'stroke-opacity': 0.55 }),
    line(CORD, url(3), 1.9, 'wm-k'),
    // the USB-A head
    ...X.raised(USB_NECK, url(3), 'wm-a'),
    ...X.raised(USB_TIP, v('c2'), 'wm-a'),
    ['path', { d: M(SLOTS), fill: sh, 'fill-opacity': 0.85, class: 'wm-a' }],
    ...X.raised(USB_BODY, url(3), 'wm-a'),
    ['path', { d: M('M5.6 8.7H8.4'), stroke: sh, 'stroke-opacity': 0.45, 'stroke-width': r2(0.7 * X.S), 'stroke-linecap': 'round', class: 'wm-a' }],
    // the plug head
    ...X.raised(PRONGS, v('c2'), 'wm-a'),
    ...X.raised(PLUG_NECK, url(3), 'wm-a'),
    ...X.raised(PLUG_BODY, url(3), 'wm-a'),
    ['path', { d: M('M15.6 14.5H18.4'), stroke: sh, 'stroke-opacity': 0.45, 'stroke-width': r2(0.7 * X.S), 'stroke-linecap': 'round', class: 'wm-a' }],
  ]
}
