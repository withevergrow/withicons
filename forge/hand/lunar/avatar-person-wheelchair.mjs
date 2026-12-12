// forge/hand/lunar/avatar-person-wheelchair.mjs — a person seated in a wheelchair, in the avatars' skin, hair and lucky-jacket
// roles: head, jacketed torso, bent legs and an arm reaching to the handrim of one large gold wheel, gold frame and footrest.
import { C } from '../../styles/_lunar-core.mjs'

const r2 = v => Math.round(v * 100) / 100
const disc = (cx, cy, r) => `M${r2(cx - r)} ${r2(cy)}a${r2(r)} ${r2(r)} 0 1 0 ${r2(2 * r)} 0a${r2(r)} ${r2(r)} 0 1 0 ${r2(-2 * r)} 0z`
const glint = (x, y, r) => {
  const w = r * 0.09
  return `M${r2(x)} ${r2(y - r)}Q${r2(x + w)} ${r2(y - w)} ${r2(x + r)} ${r2(y)}Q${r2(x + w)} ${r2(y + w)} ${r2(x)} ${r2(y + r)}` +
    `Q${r2(x - w)} ${r2(y + w)} ${r2(x - r)} ${r2(y)}Q${r2(x - w)} ${r2(y - w)} ${r2(x)} ${r2(y - r)}z`
}
const st = (o, c) => ['stop', { offset: o, 'stop-color': c }]
// red lacquer (0) and gold foil (1) gradients, shared by every shape
const grads = (id, y0, y1) => ['defs', {}, [
  ['linearGradient', { id: id(0), x1: 0, y1: y0, x2: 0, y2: y1, gradientUnits: 'userSpaceOnUse' }, [st(0, C.c1), st(0.45, C.c1), st(1, C.c2)]],
  ['linearGradient', { id: id(1), x1: 3.5, y1: y0, x2: 20.5, y2: y1, gradientUnits: 'userSpaceOnUse' },
    [st(0, C.accent), st(0.28, C.shine), st(0.5, C.accent), st(0.78, C.edge), st(1, C.accent)]],
]]
import { personColors } from '../../styles/_lunar-people.mjs'

export default function render(icon) {
  const id = n => `wg-lunar-${icon.name}-${n}`, url = n => `url(#${id(n)})`
  // the person roles fall back to this avatar's own tones (skin c1, hair c2, jacket c4), as the generated avatars do
  const pc = personColors(icon) || {}
  const v = (r, fb) => `var(--with-lunar-${r}, ${pc[r] || fb})`
  const skin = v('c1', '#EEBF98'), hair = v('c2', '#6E4428'), jacket = v('c4', '#D8262C'), shade = v('shadow', '#A9714C')
  const rim = { stroke: url(1), 'stroke-width': 0.6, 'stroke-linejoin': 'round' }
  const line = { stroke: C.ink, 'stroke-width': 0.42, 'stroke-linejoin': 'round' }
  const ring = disc(9, 16.25, 5.25) + 'M13 16.25a4 4 0 1 0 -8 0a4 4 0 1 0 8 0z'
  const body = 'M7 10Q7 7.75 9.5 7.75Q12 7.75 12 10V11H15.5Q17.25 11 17.25 12.75V17.75H15.25V13.75H9.5Q7 13.75 7 11.5Z'
  const shoe = 'M15 17.75H18.75Q19.75 17.75 19.75 18.6Q19.75 19.4 18.75 19.4H15Z'
  const hairD = 'M7.3 5.25Q6.9 2.4 9.6 2.3Q12.1 2.3 11.9 4.6Q10.7 3.9 9.4 4.25Q8.5 4.5 7.3 5.25Z'
  return [
    grads(id, 2.3, 21.75),
    // frame: push handle and backrest, footrest and caster (gold, ink outline under)
    ['path', { d: 'M4.75 7.75H6V13.75M13.25 14.5L15.25 19.9H19.25', fill: 'none', stroke: C.ink, 'stroke-width': 1.6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: 'wm-k' }],
    ['path', { d: 'M4.75 7.75H6V13.75M13.25 14.5L15.25 19.9H19.25', fill: 'none', stroke: url(1), 'stroke-width': 0.9, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: 'wm-k' }],
    ['path', { d: disc(16.25, 21, 0.9), fill: url(1), ...line, class: 'wm-k' }],
    // the big wheel with its hub
    ['path', { d: ring, fill: url(1), 'fill-rule': 'evenodd', ...line, class: 'wm-k' }],
    ['path', { d: 'M9 16.25m-3.1 0a3.1 3.1 0 1 0 6.2 0a3.1 3.1 0 1 0 -6.2 0', fill: 'none', stroke: C.accent, 'stroke-width': 0.4, opacity: 0.8, class: 'wm-k' }],
    ['path', { d: disc(9, 16.25, 1.1), fill: url(1), ...line, class: 'wm-k' }],
    // the seated person
    ['path', { d: body, fill: jacket, ...line, class: 'wm-k' }],
    ['path', { d: shoe, fill: C.ink, class: 'wm-k' }],
    ['path', { d: disc(9.5, 4.85, 2.35), fill: skin, ...line, class: 'wm-k' }],
    ['path', { d: hairD, fill: hair, class: 'wm-k' }],
    ['path', { d: disc(10.75, 5.1, 0.32), fill: C.ink, class: 'wm-k' }],
    ['path', { d: 'M9.75 9.25L11.6 12.6', fill: 'none', stroke: C.ink, 'stroke-width': 2, 'stroke-linecap': 'round', class: 'wm-a' }],
    ['path', { d: 'M9.75 9.25L11.6 12.6', fill: 'none', stroke: jacket, 'stroke-width': 1.2, 'stroke-linecap': 'round', class: 'wm-a' }],
    ['path', { d: disc(11.95, 13.05, 0.75), fill: skin, ...line, class: 'wm-a' }],
    ['path', { d: 'M7.6 11.6Q8 13 9.5 13.1', fill: 'none', stroke: shade, 'stroke-width': 0.4, 'stroke-linecap': 'round', opacity: 0.6, class: 'wm-shine' }],
  ]
}
