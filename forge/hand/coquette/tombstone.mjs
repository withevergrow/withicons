// forge/hand/coquette/tombstone.mjs: a cream headstone carved R I P above a heart, on a rose mound with a little flower
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

// a scalloped disc: n petals of radius q on a circle of radius R
const scallop = (cx, cy, R, q, n, a0 = -90) => k.union(k.disc(cx, cy, R), Array.from({ length: n }, (_, i) => { const a = (a0 + i * 360 / n) * Math.PI / 180; return k.disc(cx + R * Math.cos(a), cy + R * Math.sin(a), q) }))

const parts = () => {
  return [
    k.rose(k.arch(6.4, 2, 19.6, 20), { plate: 'K' }), k.cream(k.arch(4.4, 2.4, 17.6, 20)),
    k.fill(k.union(k.tube('M7.4 12 V7.6 H8.6 A1.25 1.25 0 0 1 8.6 10.1 H7.4 M8.7 10.1 L9.8 12', 0.95), k.tube('M11.4 7.6 V12', 0.95), k.tube('M13.2 12 V7.6 H14.4 A1.25 1.25 0 0 1 14.4 10.1 H13.2', 0.95)), 'ink'),
    k.heart(11, 15.2, 3.2, 0, { plate: 'K' }),
    k.rose(k.path('M1.6 21.8 C2 18.8 5 18 8 18.6 C11 17.6 14 18.2 16 18.6 C19 18 22 18.8 22.4 21.8 Z')),
    k.satin(scallop(19, 17, 1.1, 0.85, 5), { plate: 'A', ow: 0.4 }), k.pearl(19, 17, 0.65, { plate: 'A' }),
  ]
}
export default function render() {
  return paint(parts().flat(Infinity).filter(Boolean))
}
