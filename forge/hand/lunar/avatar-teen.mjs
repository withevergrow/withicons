// forge/hand/lunar/avatar-teen.mjs — a teen in a red lacquer hoodie: the hood up but open round a large, light face with a dark fringe, gold drawstrings and the same shoulders as the other people avatars; the generated drawing hid a tiny dark face in the hood.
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

// person roles, as the generated people avatars use them: c1 skin, c2 hoodie, c3 hood lining shade, ink hair + features
const v = (r, h) => `var(--with-lunar-${r}, ${h})`
const SKIN = v('c1', '#E3A77E'), HOOD = v('c2', '#D8262C'), DEEP = v('c3', '#9E0E1A'), INK = v('ink', '#2A1612')

export default function render(icon) {
  const id = n => `wg-lunar-${icon.name}-${n}`, url = n => `url(#${id(n)})`
  const rim = { stroke: url(1), 'stroke-width': 0.6, 'stroke-linejoin': 'round' }
  const body = 'M3.5 21.75Q3.5 17.5 8 16.5H16Q20.5 17.5 20.5 21.75Z'
  const hood = 'M5.75 16.5Q4.25 11.5 5.25 7.75Q6.5 2.75 12 2.75Q17.5 2.75 18.75 7.75Q19.75 11.5 18.25 16.5Z'
  const fringe = 'M7.6 10.25Q7.5 5.6 12 5.6Q16.5 5.6 16.4 10.25Q15.25 8.6 13.5 8.25Q12.75 9.25 11 9.1Q9 8.75 7.6 10.25Z'
  return [
    ['defs', {}, [['linearGradient', { id: id(1), x1: 3.5, y1: 2.75, x2: 20.5, y2: 21.75, gradientUnits: 'userSpaceOnUse' },
      [st(0, C.accent), st(0.28, C.shine), st(0.5, C.accent), st(0.78, C.edge), st(1, C.accent)]]]],
    ['path', { d: body, fill: HOOD, ...rim, class: 'wm-k' }],
    ['path', { d: hood, fill: HOOD, ...rim, class: 'wm-k' }],
    ['path', { d: 'M12 5.15Q16.65 5.15 16.75 10.75Q16.75 15.4 12 15.65Q7.25 15.4 7.25 10.75Q7.35 5.15 12 5.15Z', fill: DEEP, class: 'wm-k' }],
    ['path', { d: 'M12 5.6Q16.25 5.6 16.3 10.75Q16.3 15 12 15.15Q7.7 15 7.7 10.75Q7.75 5.6 12 5.6Z', fill: SKIN, stroke: v('ink', '#4A0A10'), 'stroke-width': 0.35, class: 'wm-k' }],
    ['path', { d: fringe, fill: INK, class: 'wm-a' }],
    ['path', { d: disc(10, 11.4, 0.6) + disc(14, 11.4, 0.6), fill: INK, class: 'wm-k' }],
    ['path', { d: 'M10.75 13.2Q12 14.1 13.25 13.2', fill: 'none', stroke: INK, 'stroke-width': 0.55, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', { d: 'M10.25 16.6V19.5M13.75 16.6V19.5', fill: 'none', stroke: url(1), 'stroke-width': 0.7, 'stroke-linecap': 'round', class: 'wm-a' }],
    ['path', { d: disc(9.85, 11.05, 0.2) + disc(13.85, 11.05, 0.2), fill: C.shine, class: 'wm-shine' }],
    ['path', { d: glint(7.1, 5.2, 0.7), fill: C.shine, class: 'wm-shine' }],
  ]
}
