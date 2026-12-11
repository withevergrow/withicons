// forge/hand/lunar/worm.mjs — a red lacquer earthworm wriggling in a wave: a round head with a cream eye and smile, a tapering
// banded body with gold segment rings, rimmed in gold foil; the generated drawing read as a bandage.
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
const cap = { fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }

// cubic point + tangent
const bez = (p, t) => {
  const u = 1 - t, a = u * u * u, b = 3 * u * u * t, c = 3 * u * t * t, d = t * t * t
  const x = a * p[0] + b * p[2] + c * p[4] + d * p[6], y = a * p[1] + b * p[3] + c * p[5] + d * p[7]
  const dx = 3 * u * u * (p[2] - p[0]) + 6 * u * t * (p[4] - p[2]) + 3 * t * t * (p[6] - p[4])
  const dy = 3 * u * u * (p[3] - p[1]) + 6 * u * t * (p[5] - p[3]) + 3 * t * t * (p[7] - p[5])
  const l = Math.hypot(dx, dy)
  return [x, y, -dy / l, dx / l]
}

export default function render(icon) {
  const id = n => `wg-lunar-${icon.name}-${n}`, url = n => `url(#${id(n)})`
  const rim = { stroke: url(1), 'stroke-width': 0.6, 'stroke-linejoin': 'round' }
  const A = [3, 17.5, 5, 12.5, 8.5, 12.25, 10.5, 15.25], B = [10.5, 15.25, 12.5, 18.25, 16, 18.5, 17.25, 12.5]
  const path = `M${A[0]} ${A[1]}C${A.slice(2).join(' ')}C${B.slice(2).join(' ')}`
  let rings = ''
  for (const [seg, t, h] of [[A, 0.32, 1.35], [A, 0.62, 1.5], [B, 0.12, 1.55], [B, 0.42, 1.6], [B, 0.72, 1.6]]) {
    const [x, y, nx, ny] = bez(seg, t)
    rings += `M${r2(x - nx * h)} ${r2(y - ny * h)}L${r2(x + nx * h)} ${r2(y + ny * h)}`
  }
  return [
    grads(id, 6, 20),
    ['path', { d: path, ...cap, stroke: url(1), 'stroke-width': 4.4, class: 'wm-k' }],
    ['path', { d: path, ...cap, stroke: url(0), 'stroke-width': 3.2, class: 'wm-k' }],
    ['path', { d: rings, ...cap, stroke: C.accent, 'stroke-width': 0.5, class: 'wm-k' }],
    ['path', { d: disc(18, 9.75, 3), fill: url(0), ...rim, class: 'wm-k' }],
    ['path', { d: disc(18.9, 9.1, 0.85), fill: C.tint, class: 'wm-k' }],
    ['path', { d: disc(19.1, 9.15, 0.45), fill: C.ink, class: 'wm-k' }],
    ['path', { d: 'M18.25 11.4Q19.25 11.9 20.1 11.1', ...cap, stroke: C.ink, 'stroke-width': 0.45, class: 'wm-k' }],
    ['path', { d: glint(16.6, 8.3, 0.7), fill: C.shine, class: 'wm-shine' }],
  ]
}
