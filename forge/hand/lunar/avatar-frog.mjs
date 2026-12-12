// forge/hand/lunar/avatar-frog.mjs — a jade frog head with a deep jade outline (the avatars' rim style): two raised eye bumps with big eyes, a wide smile and peach cheeks; the generated drawing was a pale face that read as a bear.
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
const v = (r, h) => `var(--with-lunar-${r}, ${h})`
const SKIN = v('c1', '#1FA37C'), DEEP = v('c2', '#0B6B53'), INK = v('ink', '#06322A'), WHITE = v('tint', '#FFF8E8')

export default function render() {
  const shape = ell(7.4, 8.4, 3.4, 3.4) + ell(16.6, 8.4, 3.4, 3.4) + ell(12, 14.6, 8.75, 6.25)
  return [
    ['path', { d: shape, fill: DEEP, stroke: DEEP, 'stroke-width': 2.2, 'stroke-linejoin': 'round', class: 'wm-k' }],
    ['path', { d: shape, fill: SKIN, class: 'wm-k' }],
    ['path', { d: ell(12, 16.9, 6.2, 3), fill: v('shine', '#7FD3AE'), opacity: 0.45, class: 'wm-k' }],
    ['path', { d: ell(7.4, 8.4, 2.1, 2.1) + ell(16.6, 8.4, 2.1, 2.1), fill: WHITE, class: 'wm-k' }],
    ['path', { d: ell(7.7, 8.7, 1.1, 1.1) + ell(16.9, 8.7, 1.1, 1.1), fill: INK, class: 'wm-a' }],
    ['path', { d: ell(7.35, 8.3, 0.38, 0.38) + ell(16.55, 8.3, 0.38, 0.38), fill: WHITE, class: 'wm-shine' }],
    ['path', { d: ell(11, 12.6, 0.35, 0.3) + ell(13, 12.6, 0.35, 0.3), fill: INK, class: 'wm-k' }],
    ['path', { d: 'M6.5 15.1Q12 19.9 17.5 15.1', fill: 'none', stroke: INK, 'stroke-width': 0.9, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', { d: ell(5.6, 16.4, 1.1, 0.75) + ell(18.4, 16.4, 1.1, 0.75), fill: v('c4', '#F79A8A'), opacity: 0.85, class: 'wm-k' }],
  ]
}
