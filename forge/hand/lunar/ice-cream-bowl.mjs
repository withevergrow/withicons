// forge/hand/lunar/ice-cream-bowl.mjs — a sundae: a deep footed red lacquer bowl with a gold lip holding three round scoops
// (peach, jade mint, cream on top) with soft shade bands, crowned with a red cherry; the generated drawing was a hat on a plate.
import { C } from '../../styles/_lunar-core.mjs'

const r2 = v => Math.round(v * 100) / 100
const disc = (cx, cy, r) => `M${r2(cx - r)} ${r2(cy)}a${r2(r)} ${r2(r)} 0 1 0 ${r2(2 * r)} 0a${r2(r)} ${r2(r)} 0 1 0 ${r2(-2 * r)} 0z`
const glint = (x, y, r) => {
  const w = r * 0.09
  return `M${r2(x)} ${r2(y - r)}Q${r2(x + w)} ${r2(y - w)} ${r2(x + r)} ${r2(y)}Q${r2(x + w)} ${r2(y + w)} ${r2(x)} ${r2(y + r)}` +
    `Q${r2(x - w)} ${r2(y + w)} ${r2(x - r)} ${r2(y)}Q${r2(x - w)} ${r2(y - w)} ${r2(x)} ${r2(y - r)}z`
}
const st = (o, c) => ['stop', { offset: o, 'stop-color': c }]
// red lacquer (0), gold foil (1) and toasted gold (2) gradients, shared by every shape
const grads = (id, y0, y1) => ['defs', {}, [
  ['linearGradient', { id: id(0), x1: 0, y1: y0, x2: 0, y2: y1, gradientUnits: 'userSpaceOnUse' }, [st(0, C.c1), st(0.45, C.c1), st(1, C.c2)]],
  ['linearGradient', { id: id(1), x1: 3.5, y1: y0, x2: 20.5, y2: y1, gradientUnits: 'userSpaceOnUse' },
    [st(0, C.accent), st(0.28, C.shine), st(0.5, C.accent), st(0.78, C.edge), st(1, C.accent)]],
  ['linearGradient', { id: id(2), x1: 0, y1: y0, x2: 0, y2: y1, gradientUnits: 'userSpaceOnUse' }, [st(0, C.shine), st(0.4, C.accent), st(1, C.edge)]],
]]
const cap = { fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }

const shade = (cx, cy, r) => `M${r2(cx - r * 0.82)} ${r2(cy + r * 0.3)}Q${r2(cx)} ${r2(cy + r * 1.05)} ${r2(cx + r * 0.82)} ${r2(cy + r * 0.3)}` +
  `Q${r2(cx)} ${r2(cy + r * 0.72)} ${r2(cx - r * 0.82)} ${r2(cy + r * 0.3)}Z`

export default function render(icon) {
  const id = n => `wg-lunar-${icon.name}-${n}`, url = n => `url(#${id(n)})`
  const rim = { stroke: url(1), 'stroke-width': 0.6, 'stroke-linejoin': 'round' }
  const line = { stroke: C.c2, 'stroke-width': 0.42, 'stroke-linejoin': 'round' }
  const bowl = 'M4 13.5H20C20 16.75 16.75 18.75 12 18.75C7.25 18.75 4 16.75 4 13.5Z'
  const foot = 'M10.5 18.25H13.5L14.25 19.5H15.75Q16.75 19.5 16.75 20.35Q16.75 21.1 15.75 21.1H8.25Q7.25 21.1 7.25 20.35Q7.25 19.5 8.25 19.5H9.75Z'
  return [
    grads(id, 2, 21),
    ['path', { d: 'M12.25 5Q12.5 3.25 14.25 2.25', ...cap, stroke: C.c2, 'stroke-width': 0.6, class: 'wm-a' }],
    ['path', { d: disc(7.9, 11.5, 3), fill: C.c4, ...rim, class: 'wm-a' }],
    ['path', { d: disc(16.1, 11.5, 3), fill: C.c3, ...rim, class: 'wm-a' }],
    ['path', { d: shade(7.9, 11.5, 3), fill: C.c1, opacity: 0.3, class: 'wm-a' }],
    ['path', { d: shade(16.1, 11.5, 3), fill: C.ink, opacity: 0.3, class: 'wm-a' }],
    ['path', { d: disc(12, 8.6, 3.3), fill: C.tint, ...rim, class: 'wm-a' }],
    ['path', { d: shade(12, 8.6, 3.3), fill: C.accent, opacity: 0.4, class: 'wm-a' }],
    ['path', { d: disc(12, 5.1, 1.3), fill: url(0), ...line, class: 'wm-a' }],
    ['path', { d: foot, fill: url(2), ...line, class: 'wm-k' }],
    ['path', { d: bowl, fill: url(0), ...rim, class: 'wm-k' }],
    ['path', { d: 'M3.5 13.5Q3.5 12.75 4.25 12.75H19.75Q20.5 12.75 20.5 13.5Q20.5 14.2 19.75 14.2H4.25Q3.5 14.2 3.5 13.5Z', fill: url(2), ...line, class: 'wm-k' }],
    ['path', { d: 'M6.75 16.1Q12 17.9 17.25 16.1', ...cap, stroke: C.accent, 'stroke-width': 0.3, class: 'wm-shine' }],
    ['path', { d: glint(10.3, 7.4, 0.6) + glint(11.5, 4.6, 0.35), fill: C.shine, class: 'wm-shine' }],
  ]
}
