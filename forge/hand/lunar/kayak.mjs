// forge/hand/lunar/kayak.mjs — a long pointed red lacquer kayak seen from above with a dark cockpit, a gold double-bladed paddle held clear above it and a jade ripple; the generated drawing was a diagonal tangle that read as a bug.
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
// a capsule from (x1, y1) to (x2, y2) with radius r
const cap = (x1, y1, x2, y2, r) => {
  const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy), nx = -dy / L * r, ny = dx / L * r
  return `M${r2(x1 + nx)} ${r2(y1 + ny)}L${r2(x2 + nx)} ${r2(y2 + ny)}A${r2(r)} ${r2(r)} 0 0 0 ${r2(x2 - nx)} ${r2(y2 - ny)}` +
    `L${r2(x1 - nx)} ${r2(y1 - ny)}A${r2(r)} ${r2(r)} 0 0 0 ${r2(x1 + nx)} ${r2(y1 + ny)}Z`
}

// an ellipse with its axis turned by deg (baked into the arcs)
const ell = (cx, cy, rx, ry, deg) => {
  const a = deg * Math.PI / 180, ux = Math.cos(a) * rx, uy = Math.sin(a) * rx
  return `M${r2(cx + ux)} ${r2(cy + uy)}A${r2(rx)} ${r2(ry)} ${deg} 1 1 ${r2(cx - ux)} ${r2(cy - uy)}A${r2(rx)} ${r2(ry)} ${deg} 1 1 ${r2(cx + ux)} ${r2(cy + uy)}Z`
}

export default function render(icon) {
  const id = n => `wg-lunar-${icon.name}-${n}`, url = n => `url(#${id(n)})`
  const rim = { stroke: url(1), 'stroke-width': 0.6, 'stroke-linejoin': 'round' }
  const line = { stroke: C.c2, 'stroke-width': 0.42, 'stroke-linejoin': 'round' }
  const hull = 'M1.5 15.5C6.5 12.25 17.5 12.25 22.5 15.5C17.5 18.75 6.5 18.75 1.5 15.5Z'
  const ang = -13
  return [
    grads(id, 3, 21),
    ['path', { d: hull, fill: url(0), ...rim, class: 'wm-k' }],
    ['path', { d: 'M5 14.9Q12 12.9 19 14.9', fill: 'none', stroke: C.accent, 'stroke-width': 0.3, 'stroke-linecap': 'round', class: 'wm-shine' }],
    ['path', { d: 'M12 14.35A2.9 1.15 0 1 1 12 16.65A2.9 1.15 0 1 1 12 14.35Z', fill: C.c2, ...rim, class: 'wm-k' }],
    ['path', { d: cap(5.25, 9.75, 18.75, 6.75, 0.65) + ell(3.9, 10.05, 2.6, 1.35, ang) + ell(20.1, 6.45, 2.6, 1.35, ang), fill: url(1), ...line, class: 'wm-a' }],
    ['path', { d: 'M4.5 20.75Q6.5 19.5 8.5 20.75T12.5 20.75T16.5 20.75T20.5 20.75', fill: 'none', stroke: C.c3, 'stroke-width': 1.2, 'stroke-linecap': 'round', class: 'wm-deco' }],
    ['path', { d: glint(5.6, 15.4, 0.5), fill: C.shine, class: 'wm-shine' }],
  ]
}
