// forge/hand/coquette/rakhi.mjs: a rakhi: a layered rose and gold rosette with a red jewel, on a satin cord ending in pearl tassels
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

// a scalloped disc: n petals of radius q on a circle of radius R
const scallop = (cx, cy, R, q, n, a0 = -90) => k.union(k.disc(cx, cy, R), Array.from({ length: n }, (_, i) => { const a = (a0 + i * 360 / n) * Math.PI / 180; return k.disc(cx + R * Math.cos(a), cy + R * Math.sin(a), q) }))

const parts = () => {
  return [
    k.satin(k.union(k.tube('M2.6 15.6 C4 12 6 11.4 9 12', 1.7), k.tube('M21.4 15.6 C20 12 18 11.4 15 12', 1.7)), { plate: 'A' }),
    k.gold(k.union(k.path('M2.6 16 L4.2 20.8 L2.9 20.2 L1.8 21.2 L1.1 20.4 Z'), k.path('M21.4 16 L19.8 20.8 L21.1 20.2 L22.2 21.2 L22.9 20.4 Z')), { ow: 0.35 }),
    k.pearl(2.6, 15.8, 1.3, { plate: 'A' }), k.pearl(21.4, 15.8, 1.3, { plate: 'A' }),
    k.body(scallop(12, 12, 5.6, 1.9, 10)), k.gold(k.disc(12, 12, 4.7), { plate: 'K' }),
    k.pearls(k.circlePts(12, 12, 3.7), 0.6, { closed: true, step: 1.95, plate: 'K' }),
    k.satin(k.disc(12, 12, 2.5)), k.fill(k.heartShape(12, 12.1, 2.5), 'edge', { plate: 'S' }),
  ]
}
export default function render() {
  return paint(parts().flat(Infinity).filter(Boolean))
}
