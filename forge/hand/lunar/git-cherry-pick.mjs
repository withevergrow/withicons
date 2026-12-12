// forge/hand/lunar/git-cherry-pick.mjs — a gold git branch with two lacquer commit nodes, a jade arrow arcing off it and a red lacquer cherry (jade stem and leaf) as the picked commit; the generated drawing lost the branch.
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
  ['linearGradient', { id: id(1), x1: 3, y1: y0, x2: 21, y2: y1, gradientUnits: 'userSpaceOnUse' },
    [st(0, C.accent), st(0.28, C.shine), st(0.5, C.accent), st(0.78, C.edge), st(1, C.accent)]],
]]

export default function render(icon) {
  const id = n => `wg-lunar-${icon.name}-${n}`, url = n => `url(#${id(n)})`
  const rim = { stroke: url(1), 'stroke-width': 0.6, 'stroke-linejoin': 'round' }
  const tube = (w, c) => ({ fill: 'none', stroke: c, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' })
  const arrow = 'M8.25 6H9Q12 6 12 9V12.25M9.9 10.15L12 12.25L14.1 10.15'
  const stem = 'M16.25 13.5Q16.75 10 19.25 8.25'
  const leaf = 'M18.75 8.75Q18.5 5 22 3.75Q22.25 7.75 18.75 8.75Z'
  return [
    grads(id, 3, 21),
    ['path', { d: 'M5.5 3.25V20.75', ...tube(2.3, url(1)), class: 'wm-k' }],
    ['path', { d: 'M5.5 3.25V20.75', ...tube(1.3, url(0)), class: 'wm-k' }],
    ['path', { d: disc(5.5, 6, 2.1) + disc(5.5, 18, 2.1), fill: url(0), ...rim, class: 'wm-a' }],
    ['path', { d: arrow, ...tube(2.1, url(1)), class: 'wm-s' }],
    ['path', { d: arrow, ...tube(1.2, C.c3), class: 'wm-s' }],
    ['path', { d: stem, ...tube(2.0, url(1)), class: 'wm-k' }],
    ['path', { d: stem, ...tube(1.1, C.c3), class: 'wm-k' }],
    ['path', { d: leaf, fill: C.c3, ...rim, class: 'wm-k' }],
    ['path', { d: disc(15.25, 17.25, 3.9), fill: url(0), ...rim, class: 'wm-k' }],
    ['path', { d: glint(13.75, 15.75, 0.9), fill: C.shine, class: 'wm-shine' }],
  ]
}
