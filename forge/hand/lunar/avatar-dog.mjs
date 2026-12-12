// forge/hand/lunar/avatar-dog.mjs — a puppy on cream rice paper with a crimson outline (like the other avatars): floppy crimson ears, dot eyes, a pale muzzle with a big dark nose and a pink tongue; the generated drawing was a washed-out outline.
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

const ell = (cx, cy, rx, ry) => `M${r2(cx - rx)} ${r2(cy)}a${r2(rx)} ${r2(ry)} 0 1 0 ${r2(2 * rx)} 0a${r2(rx)} ${r2(ry)} 0 1 0 ${r2(-2 * rx)} 0z`
const NOSE = 'var(--with-lunar-ink, #4A0A10)', TONGUE = 'var(--with-lunar-accent, #F2788A)'

export default function render() {
  const ink = { stroke: C.c2, 'stroke-width': 1.6, 'stroke-linejoin': 'round' }
  const ears = 'M7.75 6.25Q3.25 5.5 2.75 10.75Q2.5 15 4.75 15.5Q6.5 15.75 7.25 12.75Z' +
    'M16.25 6.25Q20.75 5.5 21.25 10.75Q21.5 15 19.25 15.5Q17.5 15.75 16.75 12.75Z'
  return [
    ['path', { d: ell(12, 13.25, 6.5, 7), fill: C.tint, ...ink, class: 'wm-k' }],
    ['path', { d: ears, fill: C.c2, ...ink, class: 'wm-k' }],
    ['path', { d: ell(12, 16, 3.4, 2.6), fill: C.shine, class: 'wm-k' }],
    ['path', { d: 'M11.3 17.3Q11.1 19.6 12 19.6Q12.9 19.6 12.7 17.3Z', fill: TONGUE, stroke: C.c2, 'stroke-width': 0.4, class: 'wm-k' }],
    ['path', { d: 'M12 15.4V16.9M10.25 16.8Q11.2 17.75 12 16.9Q12.8 17.75 13.75 16.8', fill: 'none', stroke: NOSE, 'stroke-width': 0.6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: 'wm-k' }],
    ['path', { d: 'M10.4 14.2Q12 13.3 13.6 14.2Q13.4 15.6 12 15.75Q10.6 15.6 10.4 14.2Z', fill: NOSE, class: 'wm-k' }],
    ['path', { d: ell(9.4, 11.6, 0.95, 1.05) + ell(14.6, 11.6, 0.95, 1.05), fill: NOSE, class: 'wm-a' }],
    ['path', { d: ell(9.1, 11.25, 0.33, 0.33) + ell(14.3, 11.25, 0.33, 0.33) + ell(11.4, 14.15, 0.45, 0.25), fill: C.tint, class: 'wm-shine' }],
  ]
}
