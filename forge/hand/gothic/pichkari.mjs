// forge/hand/gothic/pichkari.mjs — a Holi pichkari pump aimed up-right: a gilt barrel with a ruby glass window of
// coloured water, a tapered nozzle, a stone plunger rod with a gilt T handle, and a fan of three coloured glass drops of spray.
import { G as g } from '../../styles/_gothic-kit.mjs'
import { paint } from '../../styles/_gothic-paint.mjs'

const A = -35 * Math.PI / 180, CX = 9.4, CY = 14.4
const r2 = v => Math.round(v * 100) / 100
const T = ([u, v]) => [r2(CX + u * Math.cos(A) - v * Math.sin(A)), r2(CY + u * Math.sin(A) + v * Math.cos(A))]
const box = (u0, v0, u1, v1) => g.poly([[u0, v0], [u1, v0], [u1, v1], [u0, v1]].map(T))
const round = (F, r) => g.grow(g.shrink(F, r), r)

export default function render() {
  const barrel = round(box(-3.8, -2.7, 5, 2.7), 0.9)
  const nozzle = round(g.poly([[4.6, -1.7], [8.4, -0.7], [8.4, 0.7], [4.6, 1.7]].map(T)), 0.3)
  const rod = box(-7.6, -0.65, -3.6, 0.65)
  const handle = round(box(-9, -3.3, -7.4, 3.3), 0.55)
  const tip = T([8.4, 0])
  const drop = (deg, d) => { const a = A + deg * Math.PI / 180; return [r2(tip[0] + d * Math.cos(a)), r2(tip[1] + d * Math.sin(a))] }
  // a teardrop of coloured water flying out along deg: round head away from the nozzle, point towards it
  const tear = deg => {
    const [hx, hy] = drop(deg, 5), [px, py] = drop(deg, 2.3), a = Math.atan2(hy - py, hx - px), r = 1.35
    return g.union(g.circle(hx, hy, r), g.poly([[px, py], [r2(hx + r * Math.sin(a)), r2(hy - r * Math.cos(a))], [r2(hx - r * Math.sin(a)), r2(hy + r * Math.cos(a))]]))
  }
  const parts = [
    g.stone(rod, { thin: true }),
    g.gilt(g.union(handle, nozzle), { outline: 0.35 }),
    g.gilt(barrel, { outline: 0.35 }),
    g.glass(round(box(-2.5, -1.4, 3.7, 1.4), 0.45), 'c1', { outline: 0.25, glow: 0.35 }),
    ...[[-46, 'c4'], [0, 'c1'], [46, 'c2']].map(([deg, role]) => g.glass(tear(deg), role, { outline: 0.4, glow: 0.35, glint: false, plate: 'S' })),
  ]
  return paint(parts.flat(Infinity).filter(Boolean))
}
