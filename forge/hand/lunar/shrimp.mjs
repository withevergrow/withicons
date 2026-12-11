// forge/hand/lunar/shrimp.mjs — a red lacquer shrimp curled into a C: a thick rounded head with a cream eye, a pointed rostrum
// and two long gold antennae, a tapering body banded by gold segment lines, small gold legs and a gold fan tail; one silhouette.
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

const CX = 11.25, CY = 12, RO = 8, A0 = -18, A1 = -248
const pt = (a, r) => [CX + r * Math.cos(a * Math.PI / 180), CY + r * Math.sin(a * Math.PI / 180)]
const at = t => A0 + (A1 - A0) * t
const rin = t => RO - (5 - 2.9 * t) // body 5 thick at the head, 2.1 at the tail
const P = q => `${r2(q[0])} ${r2(q[1])}`

export default function render(icon) {
  const id = n => `wg-lunar-${icon.name}-${n}`, url = n => `url(#${id(n)})`
  const rim = { stroke: url(1), 'stroke-width': 0.6, 'stroke-linejoin': 'round' }
  const line = { stroke: C.c2, 'stroke-width': 0.42, 'stroke-linejoin': 'round' }
  const N = 20, out = [], inn = []
  for (let i = 0; i <= N; i++) { out.push(pt(at(i / N), RO)); inn.push(pt(at(i / N), rin(i / N))) }
  // head cap bulges forward (towards increasing angle) into a short rostrum
  const tip = pt(A0 + 24, RO - 1.2)
  const body = `M${P(out[N])}L${P(inn[N])}` + inn.slice(0, N).reverse().map(q => `L${P(q)}`).join('') +
    `Q${P(pt(A0 + 16, rin(0) - 0.3))} ${P(tip)}Q${P(pt(A0 + 12, RO + 0.6))} ${P(out[0])}` +
    out.slice(1).map(q => `L${P(q)}`).join('') + 'Z'
  let seg = ''
  for (const t of [0.22, 0.38, 0.54, 0.7, 0.85]) seg += `M${P(pt(at(t), rin(t) + 0.5))}L${P(pt(at(t), RO - 0.5))}`
  let legs = ''
  for (const t of [0.08, 0.2, 0.32, 0.44]) {
    const p = pt(at(t), rin(t) + 0.2), q = pt(at(t) + 22, rin(t) - 1.7)
    legs += `M${P(p)}L${P(q)}`
  }
  // fan tail: three lobes opening away from the last segment
  const e = pt(A1, (RO + rin(1)) / 2), ta = (A1 + 90) * Math.PI / 180, nx = -Math.cos(ta), ny = -Math.sin(ta)
  const fp = (d, s) => [e[0] + nx * d - ny * s, e[1] + ny * d + nx * s]
  const tail = `M${P(fp(-0.6, 0))}L${P(fp(4, -3.1))}Q${P(fp(5, -1.5))} ${P(fp(4.2, 0))}Q${P(fp(5, 1.5))} ${P(fp(4, 3.1))}Z`
  const fin = `M${P(fp(0.6, 0))}L${P(fp(3.7, 0))}M${P(fp(0.6, 0))}L${P(fp(3.4, -1.9))}M${P(fp(0.6, 0))}L${P(fp(3.4, 1.9))}`
  const h = pt(A0 + 14, RO - 1.4)
  const ant = `M${P(h)}C${r2(h[0] + 3)} ${r2(h[1] - 1)} 20 6 21.5 2.75M${P(h)}C${r2(h[0] + 3)} ${r2(h[1] + 0.5)} 21 9.75 22.5 9.25`
  return [
    grads(id, 4, 20.5),
    ['path', { d: ant, ...cap, stroke: C.edge, 'stroke-width': 1.1, class: 'wm-k' }],
    ['path', { d: ant, ...cap, stroke: url(1), 'stroke-width': 0.55, class: 'wm-k' }],
    ['path', { d: tail, fill: url(1), ...line, class: 'wm-k' }],
    ['path', { d: fin, ...cap, stroke: C.edge, 'stroke-width': 0.35, class: 'wm-k' }],
    ['path', { d: body, fill: url(0), ...rim, class: 'wm-k' }],
    ['path', { d: legs, ...cap, stroke: url(1), 'stroke-width': 0.65, class: 'wm-k' }],
    ['path', { d: seg, ...cap, stroke: C.accent, 'stroke-width': 0.45, class: 'wm-k' }],
    ['path', { d: disc(...pt(A0 - 4, RO - 2), 0.9), fill: C.tint, class: 'wm-k' }],
    ['path', { d: disc(...pt(A0 - 2, RO - 1.85), 0.48), fill: C.ink, class: 'wm-k' }],
    ['path', { d: glint(6.5, 7.25, 0.8), fill: C.shine, class: 'wm-shine' }],
  ]
}
