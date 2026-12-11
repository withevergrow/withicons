// forge/hand/gothic/wreath.mjs — a holiday wreath: emerald glass leaf sprigs ringed round an open centre with a few gilt
// leaves, ruby jewel berries in three clusters and a clear ruby bow with tails at the bottom.
import { G as g } from '../../styles/_gothic-kit.mjs'
import { paint } from '../../styles/_gothic-paint.mjs'

const CX = 12, CY = 11, R = 6.9
const r2 = v => Math.round(v * 100) / 100
// a pointed leaf centred on (x, y) along angle a (deg), length L, width W
function leaf(x, y, a, L, W) {
  const c = Math.cos(a * Math.PI / 180), s = Math.sin(a * Math.PI / 180), pts = []
  for (let k = 0; k <= 8; k++) { const t = -1 + k / 4, w = W / 2 * (1 - t * t); pts.push([t * L / 2, -w]) }
  for (let k = 7; k >= 1; k--) { const t = -1 + k / 4, w = W / 2 * (1 - t * t); pts.push([t * L / 2, w]) }
  return g.poly(pts.map(([u, v]) => [r2(x + u * c - v * s), r2(y + u * s + v * c)]))
}
const at = (deg, r) => [CX + r * Math.cos(deg * Math.PI / 180), CY + r * Math.sin(deg * Math.PI / 180)]

export default function render() {
  const green = [], gold = []
  for (let k = 0; k < 11; k++) {
    const d = -90 + k * 360 / 11
    const [xo, yo] = at(d + 6, R + 1.2), [xi, yi] = at(d - 6, R - 1.2)
    green.push(leaf(xo, yo, d + 90 + 32, 5, 2.5), leaf(xi, yi, d + 90 - 32, 4.6, 2.3))
    if (k % 2) gold.push(leaf(...at(d + 16.4, R), d + 90 + 20, 3.2, 1.3))
  }
  const ring = g.union(g.ring(CX, CY, R, 3.2), ...green)
  const berries = [-60, 60 - 180, 180 + 60 - 180].flatMap(d => {
    const [x, y] = at(d - 90, R)
    return [[x - 0.9, y + 0.5], [x + 0.9, y + 0.5], [x, y - 0.8]]
  })
  const loops = g.union(
    g.path('M12 18.8 C10.2 16.4 6.6 16 6.6 18.6 C6.6 21.2 10.2 20.8 12 18.8 Z'),
    g.path('M12 18.8 C13.8 16.4 17.4 16 17.4 18.6 C17.4 21.2 13.8 20.8 12 18.8 Z'),
    g.poly([[11.4, 19.2], [9.3, 22.6], [10.9, 22.3], [12, 20.4], [13.1, 22.3], [14.7, 22.6], [12.6, 19.2]]),
  )
  const parts = [
    g.glass(ring, 'c4', { outline: 0.4, glow: 0.25, glint: false }),
    g.gilt(g.union(...gold), { thin: true, outline: 0.3, glint: false }),
    g.gilt(g.union(...berries.map(([x, y]) => g.circle(x, y, 0.9))), { thin: true, outline: 0.3, glint: false }),
    g.glass(g.union(...berries.map(([x, y]) => g.circle(x, y, 0.5))), 'c1', { outline: 0, glint: false, glow: 0.3 }),
    g.cut(g.grow(loops, 0.75)),
    g.glass(loops, 'c1', { outline: 0.4, glow: 0.3, plate: 'A' }),
    g.gilt(g.circle(12, 18.9, 1.25), { outline: 0.35, plate: 'A' }),
  ]
  return paint(parts.flat(Infinity).filter(Boolean))
}
