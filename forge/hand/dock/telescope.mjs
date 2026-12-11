// forge/hand/dock/telescope.mjs — a refracting telescope: a long tube that steps out in three widening sections from
// a small eyepiece at the lower left to a wide lens hood up right, with a lit glass lens ring at its mouth and dark
// joint bands, on a three-legged tripod. The generated glyph was a fat tilted barrel on crossed legs that read as a
// hammer. Drawn on the 24 grid, placed with the house glyph scale, tile, drop shadow and bottom lip.
import { squircle, D } from '../../styles/_dock-core.mjs'
import { colourway } from '../../styles/_dock-tune.mjs'

const NAME = 'telescope'
const S = D.GLYPH, CY = D.CY
const r2 = n => +n.toFixed(2)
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
// a full circle / ellipse on the 24 grid (two arcs; rot in degrees)
const circ = (cx, cy, r) => `M${p2(cx - r, cy)}A${r2(r)} ${r2(r)} 0 1 1 ${p2(cx + r, cy)}A${r2(r)} ${r2(r)} 0 1 1 ${p2(cx - r, cy)}Z`
const ell = (cx, cy, rx, ry, rot = 0) => {
  const a = rot * Math.PI / 180, ux = Math.cos(a) * rx, uy = Math.sin(a) * rx
  return `M${p2(cx - ux, cy - uy)}A${r2(rx)} ${r2(ry)} ${rot} 1 1 ${p2(cx + ux, cy + uy)}A${r2(rx)} ${r2(ry)} ${rot} 1 1 ${p2(cx - ux, cy - uy)}Z`
}
// the tube's own frame: u along the axis from the eyepiece, w across it (positive = below the axis)
const E = [3.25, 14.5], ANG = -29
const ca = Math.cos(ANG * Math.PI / 180), sa = Math.sin(ANG * Math.PI / 180)
const at = (u, w) => p2(E[0] + u * ca - w * sa, E[1] + u * sa + w * ca)
// a section of the tube from u0 to u1, half-width h0 at its back and h1 at its front
const sec = (u0, u1, h0, h1) => `M${at(u0, -h0)}L${at(u1, -h1)}L${at(u1, h1)}L${at(u0, h0)}Z`
const EYE = sec(0, 2.4, 1.25, 1.25)
const TUBE = sec(2, 7.6, 1.85, 2.05) + sec(7.4, 12.6, 2.45, 2.65) + sec(12.4, 17.25, 3.05, 3.25)
// the dark joint bands where the sections step out
const BANDS = sec(7.1, 7.9, 2.55, 2.55) + sec(12.1, 12.9, 3.15, 3.15)
// the lens ring at the mouth: an ellipse seen at an angle (its long axis across the tube)
const LX = 17.25
const [lcx, lcy] = at(LX, 0).split(' ').map(Number)
const LENS = ell(lcx, lcy, 3.35, 1.3, ANG + 90)
const GLASS = ell(lcx, lcy, 2.35, 0.8, ANG + 90)
// the tripod: a mount under the middle section, three legs to the floor
const [mx, my] = at(10, 2.8).split(' ').map(Number)
const LEGS = `M${p2(mx, my)}L7 21M${p2(mx, my)}L${p2(mx + 0.25, 21.25)}M${p2(mx, my)}L19 21`
const MOUNT = circ(mx, my, 1.35)

export default function render(icon) {
  const C = colourway(icon || { name: NAME, category: 'education' })
  const id = n => `wg-dock-${NAME}-${n}`
  const url = n => `url(#${id(n)})`
  const v = role => `var(--with-dock-${role}, ${C[role]})`
  const stop = (offset, role, op) => ['stop', op == null ? { offset, 'stop-color': v(role) } : { offset, 'stop-color': v(role), 'stop-opacity': op }]
  const lin = (n, x1, y1, x2, y2, stops) => ['linearGradient', { id: id(n), x1, y1, x2, y2, gradientUnits: 'userSpaceOnUse' }, stops]
  const tile = squircle(D.X0, D.Y0, D.X1, D.Y1, D.R, D.SMOOTH)
  const rim = squircle(D.X0 + 0.16, D.Y0 + 0.16, D.X1 - 0.16, D.Y1 - 0.16, D.R - 0.16, D.SMOOTH)
  const TILE = [
    ['path', { d: squircle(D.X0 + 0.2, D.Y0 + 0.5, D.X1 - 0.2, D.Y1 + 0.5, D.R, D.SMOOTH), fill: v('shadow'), 'fill-opacity': 0.28, class: 'wm-shadow' }],
    ['path', { d: tile, fill: url(0), class: 'wm-deco' }],
    ['path', { d: tile, fill: url(1), class: 'wm-deco' }],
    ['path', { d: rim, stroke: url(2), 'stroke-width': 0.32, class: 'wm-deco' }],
  ]
  const TILE_DEFS = [
    lin(0, 12, 3, 12, 33, [stop(0, 'c1'), stop(1, 'shadow')]),
    ['radialGradient', { id: id(1), cx: 12, cy: 1, r: 14, gradientUnits: 'userSpaceOnUse' }, [stop(0, 'shine', 0.42), stop(0.55, 'shine', 0.1), stop(1, 'shine', 0)]],
    lin(2, 12, 2, 12, 22, [stop(0, 'shine', 0.75), stop(0.3, 'shine', 0), stop(0.7, 'shadow', 0), stop(1, 'shadow', 0.55)]),
  ]
  // the glyph's soft shadow on the tile
  const SH = d => ['path', { d, fill: v('shadow'), 'fill-opacity': 0.4, stroke: v('shadow'), 'stroke-opacity': 0.3, 'stroke-width': 0.7, 'stroke-linejoin': 'round', class: 'wm-shadow' }]
  const SHL = (d, w) => ['path', { d, stroke: v('shadow'), 'stroke-opacity': 0.4, 'stroke-width': r2(w * S + 0.7), 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: 'wm-shadow' }]
  return [
    ['defs', {}, [
      ...TILE_DEFS,
      // 3 the tube: lit along its upper side, the tint below
      lin(3, fx(11), fy(6.5), fx(13), fy(14), [stop(0, 'shine'), stop(1, 'tint')]),
      // 4 the lens glass: the tile colour, a lit corner
      lin(4, fx(lcx - 1), fy(lcy - 2), fx(lcx + 1), fy(lcy + 2), [stop(0, 'c1'), stop(1, 'shadow')]),
    ]],
    ...TILE,
    SHL(M(LEGS, D.DROP), 1.5),
    SH(M(EYE + TUBE + LENS, D.DROP)),
    // the tripod, in the second material, under the tube
    ['path', { d: M(LEGS), stroke: v('c2'), 'stroke-width': r2(1.5 * S), 'stroke-linecap': 'round', class: 'wm-a' }],
    ['path', { d: M(MOUNT), fill: v('c2'), class: 'wm-a' }],
    // the tube: eyepiece, three sections, joint bands
    ['path', { d: M(EYE), fill: v('shadow'), 'fill-opacity': 0.75, stroke: v('shadow'), 'stroke-opacity': 0.75, 'stroke-width': 0.5, 'stroke-linejoin': 'round', class: 'wm-k' }],
    ['path', { d: M(TUBE), fill: url(3), stroke: url(3), 'stroke-width': 0.5, 'stroke-linejoin': 'round', class: 'wm-k' }],
    ['path', { d: M(BANDS), fill: v('shadow'), 'fill-opacity': 0.55, class: 'wm-k' }],
    // the lens ring and its glass
    ['path', { d: M(LENS), fill: v('c2'), class: 'wm-k' }],
    ['path', { d: M(GLASS), fill: url(4), class: 'wm-k' }],
    ['path', { d: M(ell(lcx - 0.35, lcy - 0.5, 0.9, 0.3, ANG + 90)), fill: v('shine'), 'fill-opacity': 0.7, class: 'wm-shine' }],
  ]
}
