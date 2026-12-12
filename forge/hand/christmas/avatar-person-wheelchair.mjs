// forge/hand/christmas/avatar-person-wheelchair.mjs — a person in a wheelchair, facing right, drawn as a filled avatar:
// a round face with hair, eyes and a smile under a snow cap, a cranberry jumper with the hand on the wheel rim, pine trousers,
// on a bold gold chair (a big wheel with a hub and spokes, back, seat, footrest and a small caster). Replaces a thin,
// light figure that read weak next to its filled siblings.
import { C, num } from '../../styles/_christmas-core.mjs'

const N = 'avatar-person-wheelchair'
const id = k => `wg-christmas-${N}-${k}`, url = k => `url(#${id(k)})`
const st = (o, c, op) => ['stop', op === undefined ? { offset: o, 'stop-color': c } : { offset: o, 'stop-color': c, 'stop-opacity': op }]
const INK = { stroke: C.ink, 'stroke-width': 0.6, 'stroke-linejoin': 'round' }
const P = (a, b) => `${num(a)} ${num(b)}`
const disc = (cx, cy, r) => `M${num(cx - r)} ${num(cy)}a${num(r)} ${num(r)} 0 1 0 ${num(2 * r)} 0a${num(r)} ${num(r)} 0 1 0 ${num(-2 * r)} 0z`
const sparkle = (x, y, r) => { const q = r * 0.22; return `M${P(x, y - r)}Q${P(x + q, y - q)} ${P(x + r, y)}Q${P(x + q, y + q)} ${P(x, y + r)}Q${P(x - q, y + q)} ${P(x - r, y)}Q${P(x - q, y - q)} ${P(x, y - r)}z` }
const V = (r, h) => `var(--with-christmas-${r}, ${h})`
// person roles as in the sibling avatars: skin c1, hair c2, jumper c4 (per-icon palettes recolour them)
const SKIN = V('c1', '#C98B5E'), HAIR = V('c2', '#3A2418'), TOP = V('c4', '#C8203A'), SH = V('shadow', '#5E3518')

const WC = [8.8, 16.8], WR = 4.9, WI = 3.4
const FRAME = 'M5.2 7.8V12.4H14.4L16 19.2H19.6'
const LEGS = 'M8 11.2H14.2L15.2 17.8'
const TORSO = 'M6.6 12.4V10.2Q6.6 8 8.8 8H10.2Q12.2 8 12.5 10L12.8 12.4Z'
const ARM = 'M10.5 9.8L11.6 12.4'
const FACE = disc(9.8, 4.9, 2.4)
const HAIRD = 'M7.4 5C7.2 3.2 8.3 2.3 9.8 2.3C11.3 2.3 12.4 3.2 12.2 4.7C11.7 4 11 3.7 10.4 3.7C9.6 4.3 8.5 4.5 7.4 5Z'

export default function render() {
  const line = { fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }
  const wheel = disc(WC[0], WC[1], WR) + disc(WC[0], WC[1], WI)
  const spokes = [0, 1, 2, 3].map(k => { const a = k * Math.PI / 4 + 0.3, c = Math.cos(a) * WI, s = Math.sin(a) * WI; return `M${P(WC[0] - c, WC[1] - s)}L${P(WC[0] + c, WC[1] + s)}` }).join('')
  return [
    ['defs', {}, [
      ['linearGradient', { id: id(0), x1: 4, y1: 2, x2: 14, y2: 22, gradientUnits: 'userSpaceOnUse' }, [st(0, C.shine, 0.34), st(0.42, C.shine, 0), st(0.58, SH, 0), st(1, SH, 0.42)]],
      ['linearGradient', { id: id(1), x1: 0, y1: 1, x2: 0, y2: 3.4, gradientUnits: 'userSpaceOnUse' }, [st(0.25, C.shine), st(1, C.tint)]],
    ]],
    // chair: frame behind the figure
    ['path', { d: FRAME, ...line, stroke: C.ink, 'stroke-width': 2.4 }],
    ['path', { d: FRAME, ...line, stroke: C.c3, 'stroke-width': 1.3 }],
    ['path', { d: disc(18, 20.7, 1.2), fill: C.c3, ...INK, 'stroke-width': 0.5 }],
    // legs, then torso and arm
    ['path', { d: LEGS, ...line, stroke: C.ink, 'stroke-width': 3.4, class: 'wm-k' }],
    ['path', { d: LEGS, ...line, stroke: V('c2', '#1F6E46'), 'stroke-width': 2.2, class: 'wm-k' }],
    ['path', { d: 'M14.4 18.5H17.2', ...line, stroke: C.ink, 'stroke-width': 1.6, class: 'wm-k' }],
    ['path', { d: TORSO, fill: TOP, ...INK, class: 'wm-k' }],
    ['path', { d: TORSO, fill: url(0), class: 'wm-shine' }],
    // the big wheel in front of the figure
    ['path', { d: spokes, ...line, stroke: C.ink, 'stroke-width': 0.5, 'stroke-opacity': 0.75 }],
    ['path', { d: wheel, fill: C.c3, 'fill-rule': 'evenodd', ...INK }],
    ['path', { d: wheel, fill: url(0), 'fill-rule': 'evenodd', class: 'wm-shine' }],
    ['path', { d: disc(WC[0], WC[1], 1.1), fill: C.c1, ...INK, 'stroke-width': 0.5 }],
    // the arm reaching down to the hand rim
    ['path', { d: ARM, ...line, stroke: C.ink, 'stroke-width': 2.8, class: 'wm-k' }],
    ['path', { d: ARM, ...line, stroke: TOP, 'stroke-width': 1.6, class: 'wm-k' }],
    ['path', { d: disc(11.85, 13.05, 0.8), fill: SKIN, ...INK, 'stroke-width': 0.45, class: 'wm-k' }],
    // head
    ['path', { d: FACE, fill: SKIN, ...INK, class: 'wm-k' }],
    ['path', { d: HAIRD, fill: HAIR, ...INK, 'stroke-width': 0.5, class: 'wm-k' }],
    ['path', { d: disc(8.85, 5.3, 0.4) + disc(10.75, 5.3, 0.4), fill: C.ink, class: 'wm-k' }],
    ['path', { d: 'M9 6.4Q9.8 7.1 10.6 6.4', ...line, stroke: C.ink, 'stroke-width': 0.45, class: 'wm-k' }],
    ['path', { d: 'M8 2.9C8.3 1.7 9 1.2 9.8 1.2C10.6 1.2 11.3 1.7 11.6 2.9Q11.1 3.4 10.6 3Q10.2 3.5 9.8 3.1Q9.4 3.5 9 3Q8.5 3.4 8 2.9Z', fill: url(1), stroke: C.ink, 'stroke-width': 0.38, 'stroke-linejoin': 'round', class: 'wm-deco' }],
    ['path', { d: sparkle(19.6, 4.4, 1.5), fill: C.accent, stroke: C.ink, 'stroke-width': 0.28, 'stroke-linejoin': 'round', class: 'wm-deco' }],
  ]
}
