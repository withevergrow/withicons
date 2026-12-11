// forge/hand/lunar/mistletoe.mjs — a hanging mistletoe sprig: a red lacquer ribbon bow with a gold-foil rim on top, a jade
// stem, two paired jade oval leaves with gold midribs and a cluster of three cream berries; the generated one read as a bow tie.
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

export default function render(icon) {
  const id = n => `wg-lunar-${icon.name}-${n}`, url = n => `url(#${id(n)})`
  const rim = { stroke: url(1), 'stroke-width': 0.6, 'stroke-linejoin': 'round' }
  const line = { stroke: C.c2, 'stroke-width': 0.42, 'stroke-linejoin': 'round' }
  const bow = 'M12 4.25L7.75 1.9Q6.5 1.4 6.5 2.75V5.75Q6.5 7.1 7.75 6.6Z' +
    'M12 4.25L16.25 1.9Q17.5 1.4 17.5 2.75V5.75Q17.5 7.1 16.25 6.6Z' +
    'M11.2 4.9L9.25 9.4L10.6 9L11.3 10.1L12.6 5.2ZM12.8 4.9L14.75 9.4L13.4 9L12.7 10.1L11.4 5.2Z'
  const knot = 'M11.1 3.4H12.9Q13.4 3.4 13.4 3.9V4.85Q13.4 5.35 12.9 5.35H11.1Q10.6 5.35 10.6 4.85V3.9Q10.6 3.4 11.1 3.4Z'
  const leafL = 'M11.5 12.25C7.5 12.5 4.75 16.5 5.75 21.25C9.75 20.5 12.25 17 11.5 12.25Z'
  const leafR = 'M12.5 12.25C16.5 12.5 19.25 16.5 18.25 21.25C14.25 20.5 11.75 17 12.5 12.25Z'
  const ribs = 'M11.1 13.1Q8.5 16 6.6 20.25M12.9 13.1Q15.5 16 17.4 20.25'
  return [
    grads(id, 1.4, 21.25),
    ['path', { d: 'M12 5.5V12.5', fill: 'none', stroke: C.c3, 'stroke-width': 1, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', { d: leafL + leafR, fill: C.c3, ...rim, class: 'wm-k' }],
    ['path', { d: ribs, fill: 'none', stroke: C.accent, 'stroke-width': 0.4, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', { d: bow, fill: url(0), ...rim, class: 'wm-k' }],
    ['path', { d: knot, fill: url(1), ...line, class: 'wm-k' }],
    ['path', { d: disc(12, 12.4, 1.35) + disc(10.5, 14.4, 1.25) + disc(13.5, 14.4, 1.25), fill: C.tint, ...line, class: 'wm-s' }],
    ['path', { d: disc(11.6, 12, 0.35) + disc(10.1, 14, 0.32) + disc(13.1, 14, 0.32), fill: C.shine, class: 'wm-shine' }],
  ]
}
