// forge/hand/lunar/lion-head.mjs — a lion-dance head: a scalloped deep crimson mane ring with a gold-foil rim around a red
// lacquer face, a gold horn, big cream eyes with gold lids, a gold nose and a wide lacquer mouth with cream teeth.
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

// a ring of outward scallops of radius R around (cx, cy)
const scallops = (cx, cy, R, n, bulge) => {
  const pt = i => { const a = -Math.PI / 2 + (i + 0.5) * 2 * Math.PI / n; return [r2(cx + R * Math.cos(a)), r2(cy + R * Math.sin(a))] }
  const ch = 2 * R * Math.sin(Math.PI / n), r = r2(ch / 2 * bulge)
  let d = `M${pt(0).join(' ')}`
  for (let i = 1; i <= n; i++) d += `A${r} ${r} 0 0 1 ${pt(i % n).join(' ')}`
  return d + 'Z'
}

export default function render(icon) {
  const id = n => `wg-lunar-${icon.name}-${n}`, url = n => `url(#${id(n)})`
  const rim = { stroke: url(1), 'stroke-width': 0.6, 'stroke-linejoin': 'round' }
  const line = { stroke: C.c2, 'stroke-width': 0.42, 'stroke-linejoin': 'round' }
  const horn = 'M10.9 6.5L12 2.9L13.1 6.5Z'
  const mouth = 'M7.75 15.25Q12 16.4 16.25 15.25Q15.9 19 12 19Q8.1 19 7.75 15.25Z'
  const teeth = 'M8.4 15.6Q12 16.6 15.6 15.6L15.4 16.5Q12 17.4 8.6 16.5Z'
  const nose = 'M10.5 12.25H13.5Q14.4 12.25 14 13.1L13.6 13.9Q13.4 14.3 12.9 14.3H11.1Q10.6 14.3 10.4 13.9L10 13.1Q9.6 12.25 10.5 12.25Z'
  return [
    grads(id, 2, 22),
    ['path', { d: scallops(12, 12.25, 8.75, 14, 1.12), fill: C.c2, ...rim, class: 'wm-k' }],
    ['path', { d: disc(12, 12.25, 7), fill: url(0), ...rim, class: 'wm-k' }],
    ['path', { d: horn, fill: url(1), ...line, class: 'wm-k' }],
    ['path', { d: disc(9.1, 10, 1.9) + disc(14.9, 10, 1.9), fill: C.tint, ...rim, class: 'wm-a' }],
    ['path', { d: disc(9.3, 10.2, 0.95) + disc(14.7, 10.2, 0.95), fill: C.ink, class: 'wm-a' }],
    ['path', { d: disc(8.95, 9.8, 0.32) + disc(14.35, 9.8, 0.32), fill: C.tint, class: 'wm-shine' }],
    ['path', { d: nose, fill: url(1), ...line, class: 'wm-k' }],
    ['path', { d: mouth, fill: C.ink, ...rim, class: 'wm-k' }],
    ['path', { d: teeth, fill: C.tint, class: 'wm-k' }],
    ['path', { d: glint(6.6, 7.4, 0.75), fill: C.shine, class: 'wm-shine' }],
  ]
}
