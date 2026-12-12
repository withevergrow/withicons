// forge/hand/lunar/wreath.mjs — a door wreath: a ring of jade leaves with gold-foil rims around a clear centre, three red
// lacquer berries and a centred red bow with gold rims at the bottom; the generated one read as a donut.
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

const CX = 12, CY = 10.75, R = 6.6
const leaf = (a, rr, tilt) => {
  const c = [CX + rr * Math.cos(a), CY + rr * Math.sin(a)], d = a + Math.PI / 2 + tilt
  const ux = Math.cos(d), uy = Math.sin(d), L = 2.7, W = 2.6
  const p0 = [c[0] - ux * L, c[1] - uy * L], p1 = [c[0] + ux * L, c[1] + uy * L]
  const n0 = [c[0] - uy * W, c[1] + ux * W], n1 = [c[0] + uy * W, c[1] - ux * W]
  return `M${r2(p0[0])} ${r2(p0[1])}Q${r2(n0[0])} ${r2(n0[1])} ${r2(p1[0])} ${r2(p1[1])}Q${r2(n1[0])} ${r2(n1[1])} ${r2(p0[0])} ${r2(p0[1])}Z`
}

export default function render(icon) {
  const id = n => `wg-lunar-${icon.name}-${n}`, url = n => `url(#${id(n)})`
  const rim = { stroke: url(1), 'stroke-width': 0.5, 'stroke-linejoin': 'round' }
  const line = { stroke: C.c2, 'stroke-width': 0.42, 'stroke-linejoin': 'round' }
  let leaves = ''
  for (let i = 0; i < 16; i++) {
    const a = -Math.PI / 2 + i * 2 * Math.PI / 16
    leaves += leaf(a, R + (i % 2 ? 0.75 : -0.75), i % 2 ? 0.3 : -0.3)
  }
  const bow = 'M12 17.25L8.25 15.4Q7.25 15 7.25 16.1V18.4Q7.25 19.5 8.25 19.1Z' +
    'M12 17.25L15.75 15.4Q16.75 15 16.75 16.1V18.4Q16.75 19.5 15.75 19.1Z' +
    'M11.3 17.9L9.75 22.25L11 21.8L11.6 22.9L12.6 18.1ZM12.7 17.9L14.25 22.25L13 21.8L12.4 22.9L11.4 18.1Z'
  const knot = 'M11.1 16.35H12.9Q13.4 16.35 13.4 16.85V17.75Q13.4 18.25 12.9 18.25H11.1Q10.6 18.25 10.6 17.75V16.85Q10.6 16.35 11.1 16.35Z'
  const berries = disc(12, 3.9, 1.15) + disc(5.6, 8.4, 1.15) + disc(18.4, 8.4, 1.15)
  return [
    grads(id, 2, 23),
    ['path', { d: disc(CX, CY, R + 1.6) + disc(CX, CY, R - 1.6), fill: C.c3, 'fill-rule': 'evenodd', class: 'wm-k' }],
    ['path', { d: leaves, fill: C.c3, ...rim, class: 'wm-k' }],
    ['path', { d: berries, fill: url(0), ...line, class: 'wm-deco' }],
    ['path', { d: disc(11.65, 3.55, 0.3) + disc(5.25, 8.05, 0.3) + disc(18.05, 8.05, 0.3), fill: C.shine, class: 'wm-shine' }],
    ['path', { d: bow, fill: url(0), ...rim, class: 'wm-a' }],
    ['path', { d: knot, fill: url(1), ...line, class: 'wm-a' }],
  ]
}
