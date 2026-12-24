// forge/hand/coquette/plum-blossom.mjs: a plum branch in flower: one open five-petal blossom with gold stamens, a small bloom and a bud
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

const polar = (cx, cy, r, deg) => [cx + r * Math.cos(deg * Math.PI / 180), cy + r * Math.sin(deg * Math.PI / 180)]

const parts = () => {
  const flower = (x, y, R, q, a0) => k.union(k.disc(x, y, R), Array.from({ length: 5 }, (_, i) => k.disc(...polar(x, y, R, a0 + i * 72), q)))
  const st = [0, 72, 144, 216, 288].map(a => a - 90)
  return [
    k.gold(k.union(k.tube('M2.4 21.6 C5 19.6 6.4 17 9.4 14.4', 2.1), k.tube('M5.8 18.2 C5.4 15 4.6 12.4 5 9', 1.5), k.tube('M6.6 17.4 C10 18.6 13 19 16 20', 1.5)), { plate: 'K' }),
    k.satin(k.path('M5 3.8 C7.2 5.4 7.4 9.4 5 10 C2.6 9.4 2.8 5.4 5 3.8 Z'), { ow: 0.5 }),
    k.rose(flower(18, 19.2, 1.6, 1.5, -80)), k.gold(k.disc(18, 19.2, 0.9), { ow: 0.35 }),
    k.body(flower(14.2, 9, 4, 3.1, -90)),
    k.ink(k.union(st.map(a => k.tube([polar(14.2, 9, 1, a), polar(14.2, 9, 3.5, a)], 0.6))), 0),
    k.gold(k.union(st.map(a => k.disc(...polar(14.2, 9, 3.6, a), 0.72))), { plate: 'S', ow: 0.3 }), k.satin(k.disc(14.2, 9, 1.5), { ow: 0.4 }),
  ]
}
export default function render() {
  return paint(parts().flat(Infinity).filter(Boolean))
}
