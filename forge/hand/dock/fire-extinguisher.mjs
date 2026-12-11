// forge/hand/dock/fire-extinguisher.mjs — a fire extinguisher: a tall bright cylinder with a domed top and a red label
// panel, a dark valve head with a squeeze lever and carry handle, and a dark hose curving out and down the right side
// to a nozzle (the part that wiggles). The generated glyph was a red blob on the red tile with a thin merged hose.
// Drawn on the 24 grid with the house tile, drop shadow and lip.
import { squircle, D } from '../../styles/_dock-core.mjs'
import { colourway } from '../../styles/_dock-tune.mjs'

const S = D.GLYPH, CY = D.CY
const r2 = n => +(+n).toFixed(2)
const fx = x => r2(12 + (x - 12) * S)
const fy = (y, dy = 0) => r2(CY + (y - 12) * S + dy)
// map absolute path data drawn on the 24 grid onto the tile (uniform scale, so arcs keep their shape)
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
const p2 = (x, y) => `${r2(x)} ${r2(y)}`
const circ = (cx, cy, r) => `M${p2(cx - r, cy)}A${r2(r)} ${r2(r)} 0 1 1 ${p2(cx + r, cy)}A${r2(r)} ${r2(r)} 0 1 1 ${p2(cx - r, cy)}Z`
const ell = (cx, cy, rx, ry) => `M${p2(cx - rx, cy)}A${r2(rx)} ${r2(ry)} 0 1 1 ${p2(cx + rx, cy)}A${r2(rx)} ${r2(ry)} 0 1 1 ${p2(cx - rx, cy)}Z`
const rr = (x0, y0, x1, y1, r) => `M${r2(x0 + r)} ${r2(y0)}H${r2(x1 - r)}A${r} ${r} 0 0 1 ${r2(x1)} ${r2(y0 + r)}V${r2(y1 - r)}A${r} ${r} 0 0 1 ${r2(x1 - r)} ${r2(y1)}` +
  `H${r2(x0 + r)}A${r} ${r} 0 0 1 ${r2(x0)} ${r2(y1 - r)}V${r2(y0 + r)}A${r} ${r} 0 0 1 ${r2(x0 + r)} ${r2(y0)}Z`

// the house tile, drop shadow, raised glyph material and bottom lip
function kit(icon, over = {}) {
  const C = { ...colourway(icon || { name: NAME, category: CAT }), ...over }
  const id = n => `wg-dock-${NAME}-${n}`, url = n => `url(#${id(n)})`
  const v = role => `var(--with-dock-${role}, ${C[role]})`
  const stop = (offset, role, op) => ['stop', op == null ? { offset, 'stop-color': v(role) } : { offset, 'stop-color': v(role), 'stop-opacity': op }]
  const lin = (n, x1, y1, x2, y2, stops) => ['linearGradient', { id: id(n), x1, y1, x2, y2, gradientUnits: 'userSpaceOnUse' }, stops]
  const tile = squircle(D.X0, D.Y0, D.X1, D.Y1, D.R, D.SMOOTH)
  const rim = squircle(D.X0 + 0.16, D.Y0 + 0.16, D.X1 - 0.16, D.Y1 - 0.16, D.R - 0.16, D.SMOOTH)
  const defs = (extra = [], sheen = true) => ['defs', {}, [
    lin(0, 12, 3, 12, 33, [stop(0, 'c1'), stop(1, 'shadow')]),
    ['radialGradient', { id: id(1), cx: 12, cy: 1, r: 14, gradientUnits: 'userSpaceOnUse' }, [stop(0, 'shine', 0.42), stop(0.55, 'shine', 0.1), stop(1, 'shine', 0)]],
    lin(2, 12, 2, 12, 22, [stop(0, 'shine', 0.75), stop(0.3, 'shine', 0), stop(0.7, 'shadow', 0), stop(1, 'shadow', 0.55)]),
    // 3 the glyph material: lit at the top, the tint below
    lin(3, 12, fy(3), 12, fy(21), [stop(0, 'shine'), stop(1, 'tint')]),
    // 4 a sheen for coloured parts
    ...(sheen ? [lin(4, 8, 5, 16, 17, [stop(0, 'shine', 0.5), stop(0.5, 'shine', 0.08), stop(1, 'shine', 0)])] : []),
    ...extra,
  ]]
  const sh = v('shadow')
  const TILE = [
    ['path', { d: squircle(D.X0 + 0.2, D.Y0 + 0.5, D.X1 - 0.2, D.Y1 + 0.5, D.R, D.SMOOTH), fill: sh, 'fill-opacity': 0.28, class: 'wm-shadow' }],
    ['path', { d: tile, fill: url(0), class: 'wm-deco' }],
    ['path', { d: tile, fill: url(1), class: 'wm-deco' }],
    ['path', { d: rim, stroke: url(2), 'stroke-width': 0.32, class: 'wm-deco' }],
  ]
  // the glyph's soft shadow on the tile (filled shapes, then stroked ones of width w on the 24 grid)
  const SH = d => ['path', { d: M(d, D.DROP), fill: sh, 'fill-opacity': 0.4, stroke: sh, 'stroke-opacity': 0.3, 'stroke-width': 0.7, 'stroke-linejoin': 'round', class: 'wm-shadow' }]
  const SHL = (d, w) => ['path', { d: M(d, D.DROP), stroke: sh, 'stroke-opacity': 0.4, 'stroke-width': r2(w * S + 0.7), 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: 'wm-shadow' }]
  // a raised filled part: darker bottom lip, then the face
  const body = (d, fill, cls = 'wm-k', lip = true) => [
    ...(lip ? [['path', { d: M(d, D.LIP), fill, class: cls }], ['path', { d: M(d, D.LIP), fill: sh, 'fill-opacity': 0.3, class: cls }]] : []),
    ['path', { d: M(d), fill, class: cls }],
  ]
  // a raised stroked part of width w on the 24 grid
  const line = (d, w, stroke, cls = 'wm-k', lip = true) => {
    const a = { 'stroke-width': r2(w * S), 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: cls }
    return [
      ...(lip ? [['path', { d: M(d, D.LIP), stroke, ...a }], ['path', { d: M(d, D.LIP), stroke: sh, 'stroke-opacity': 0.3, ...a }]] : []),
      ['path', { d: M(d), stroke, ...a }],
    ]
  }
  // flat paint on top of a part (details, shine)
  const flat = (d, fill, cls = 'wm-k', op) => ['path', op == null ? { d: M(d), fill, class: cls } : { d: M(d), fill, 'fill-opacity': op, class: cls }]
  const stroke = (d, w, s, cls = 'wm-k', op) => ['path', { d: M(d), stroke: s, ...(op == null ? {} : { 'stroke-opacity': op }), 'stroke-width': r2(w * S), 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: cls }]
  return { C, v, url, id, stop, lin, defs, TILE, SH, SHL, body, line, flat, stroke, sh, G: url(3), SHEEN: url(4) }
}
const ellr = (cx, cy, rx, ry, rot) => {
  const a = rot * Math.PI / 180, ux = Math.cos(a) * rx, uy = Math.sin(a) * rx
  return `M${p2(cx - ux, cy - uy)}A${r2(rx)} ${r2(ry)} ${rot} 1 1 ${p2(cx + ux, cy + uy)}A${r2(rx)} ${r2(ry)} ${rot} 1 1 ${p2(cx - ux, cy - uy)}Z`
}

const NAME = 'fire-extinguisher', CAT = 'objects'
const BODY = 'M6.4 12.2A4.1 4.1 0 0 1 14.6 12.2V19.6Q14.6 21.2 13 21.2H8Q6.4 21.2 6.4 19.6Z'
const NECK = rr(8.8, 6.6, 12.2, 8.6, 0.5)
const HEAD = rr(8, 5, 13, 7.2, 0.9)
const LEVER = 'M9.4 4.2L14.6 2.9'
const CARRY = 'M8.4 5.6L5.6 6.3'
const LABEL = rr(7.8, 13.2, 13.2, 18.2, 0.8)
const HOSE = 'M13 6.1C16.6 6.1 18.4 7 18.4 9.8V13.4'
const NOZZLE = 'M17.3 13.2H19.5L19.9 17.2Q18.4 18 16.9 17.2Z'

export default function render(icon) {
  const K = kit(icon)
  return [
    K.defs([], false),
    ...K.TILE,
    K.SHL(LEVER + CARRY, 1.4), K.SHL(HOSE, 1.4), K.SH(BODY + HEAD + NOZZLE),
    ...K.body(BODY, K.G),
    K.flat(LABEL, K.v('c1')),
    K.flat(rr(8.8, 14.6, 12.2, 15.3, 0.35), K.v('shine'), 'wm-k', 0.9),
    K.flat(rr(8.8, 16.2, 11, 16.9, 0.35), K.v('shine'), 'wm-k', 0.9),
    K.flat(NECK, K.v('ink')),
    ...K.line(LEVER + CARRY, 1.4, K.v('ink')),
    ...K.body(HEAD, K.v('ink')),
    ...K.line(HOSE, 1.4, K.v('ink'), 'wm-a'),
    ...K.body(NOZZLE, K.v('ink'), 'wm-a'),
  ]
}
