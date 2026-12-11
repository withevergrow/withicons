// forge/hand/coquette/shrimp.mjs — a shrimp curled in a C: a blush head at the top-right with an ink eye and two long
// antennae, a tapering segmented body (three rose segment lines) curling round to a rose fan tail, a small bow at the tail.
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

const D = Math.PI / 180, CX = 11.4, CY = 12.6, R = 5.4
const at = (deg, r = R) => [CX + r * Math.cos(deg * D), CY + r * Math.sin(deg * D)]

export default function render() {
  // the body: discs along the arc from the neck (-60) round the left to the tail (75), tapering 3.4 -> 1.6
  const discs = []
  for (let i = 0; i <= 40; i++) { const t = i / 40, a = -60 - t * 225; const [x, y] = at(a); discs.push(k.disc(x, y, 3.3 - 1.7 * t)) }
  const body = k.union(discs)
  const head = k.ellipse(16.2, 8.2, 4, 3.1, -20)
  const segs = [-110, -160, -210].map(a => { const p = at(a, R - 3.6), q = at(a, R + 3.6); return `M${p[0].toFixed(2)} ${p[1].toFixed(2)} L${q[0].toFixed(2)} ${q[1].toFixed(2)}` }).join(' ')
  const [tx, ty] = at(75)
  const tail = k.union(k.ellipse(tx + 2.4, ty + 1.6, 2.4, 1.2, 25), k.ellipse(tx + 1.4, ty + 2.8, 2.3, 1.15, 70))
  return paint([
    k.ink('M18.6 6.6 C19.8 4.6 20.8 3.4 22.2 2.6 M19.6 8.2 C20.8 7.4 21.6 7.4 22.6 7.6', 0.8),
    k.rose(tail, { plate: 'K', ow: 0.45 }),
    k.body(body, { detail: k.inter(k.tube(segs, 0.75), k.inset(body, 0.6)) }),
    k.body(head),
    k.fill(k.disc(17.4, 7.4, 0.75), 'ink'),
    k.bow(tx + 0.4, ty + 0.4, 0.4, 30),
  ].flat(Infinity).filter(Boolean))
}
