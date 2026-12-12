// forge/hand/coquette/chart-radar.mjs — a blush pentagon web with fine rose spokes and one inner ring (the web), one ribbon-red data
// polygon with pearl joints over it, and a small bow tied on the top corner, clear of the data.
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

const CX = 12, CY = 13, R = 9.2
const at = (i, r) => { const a = (-90 + 72 * i) * Math.PI / 180; return [+(CX + r * Math.cos(a)).toFixed(2), +(CY + r * Math.sin(a)).toFixed(2)] }

export default function render() {
  const outer = [0, 1, 2, 3, 4].map(i => at(i, R))
  const ringPts = [0, 1, 2, 3, 4].map(i => at(i, R * 0.78))
  const spokes = [0, 1, 2, 3, 4].map(i => { const [x, y] = at(i, R - 1.2); return `M${CX} ${CY} L${x} ${y}` }).join(' ')
  const data = [0.62, 0.5, 0.56, 0.28, 0.44].map((f, i) => at(i, R * f))
  return paint([
    k.body(k.poly(outer, 1.3)),
    k.fill(k.union(k.tube(spokes, 1), k.tube(ringPts, 1, true)), 'c2'),
    k.satin(k.poly(data, 0.5), { plate: 'A', ow: 0.5 }),
    data.map(([x, y]) => k.pearl(x, y, 0.75, { plate: 'A' })),
    k.bow(12, 3.6, 0.5, 0),
  ].flat(Infinity).filter(Boolean))
}
