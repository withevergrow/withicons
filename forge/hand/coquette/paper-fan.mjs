// forge/hand/coquette/paper-fan.mjs: an open pleated fan: alternating satin panels edged in lace, gold ribs and a red tassel
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

const polar = (cx, cy, r, deg) => [cx + r * Math.cos(deg * Math.PI / 180), cy + r * Math.sin(deg * Math.PI / 180)]

const parts = () => {
  const C = [12, 18.4], n = 7, a0 = -162, st = 144 / n
  const seg = (r0, r1) => i => k.poly([...Array.from({ length: 5 }, (_, j) => polar(...C, r1, a0 + st * (i + j / 4))), ...Array.from({ length: 5 }, (_, j) => polar(...C, r0, a0 + st * (i + 1 - j / 4)))], 0)
  const whole = k.poly([...k.circlePts(...C, 12.6, a0, a0 + 144, 40), ...k.circlePts(...C, 5, a0 + 144, a0, 20)], 0)
  const I = k.inset(whole, 0.6), ribs = k.union(Array.from({ length: n + 1 }, (_, i) => k.tube([C, polar(...C, 6, a0 + st * i)], 1.1)))
  return [
    k.lace(k.circlePts(...C, 12.6, a0 + 3, a0 + 141), 1, { plate: 'K', eyelets: false }),
    k.gold(ribs, { ow: 0.32 }),
    k.body(whole), k.fill(k.inter(I, k.union([1, 3, 5].map(seg(4, 13)))), 'c2'),
    k.ink(k.inter(whole, k.union([1, 2, 3, 4, 5, 6].map(i => k.tube([polar(...C, 5, a0 + st * i), polar(...C, 12.6, a0 + st * i)], 0.5)))), 0),
    k.gold(k.disc(...C, 1.8)), k.satin(k.path('M11.2 19.6 H12.8 L13.8 23 H10.2 Z'), { plate: 'A', ow: 0.42 }),
  ]
}
export default function render() {
  return paint(parts().flat(Infinity).filter(Boolean))
}
