// forge/hand/coquette/cupid-bow.mjs: Cupid's recurve bow in gold with a satin grip, a heart-tipped arrow drawn on the string
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

// local frame: origin (cx, cy), u along deg, v a quarter turn clockwise from it
const loc = (cx, cy, deg) => { const c = Math.cos(deg * Math.PI / 180), s = Math.sin(deg * Math.PI / 180); return (u, v) => [cx + u * c - v * s, cy + u * s + v * c] }

const parts = () => {
  const L = loc(10.2, 13.8, -45)
  const limb = Array.from({ length: 41 }, (_, i) => { const v = -9 + i * 0.45; return L(4.4 * Math.cos(Math.PI * v / 12.5), v) })
  return [
    k.fill(k.tube([L(-2.8, -9), L(-5.4, 0), L(-2.8, 9)], 0.6), 'ink'),
    k.gold(k.tube(limb, 2), { plate: 'K' }), k.satin(k.tube(limb.slice(16, 25), 2.7), { plate: 'K', ow: 0.45 }),
    k.rose(k.union(k.poly([L(-7.6, 0), L(-9.4, -2.3), L(-5.6, -2.3), L(-3.8, 0)], 0.3), k.poly([L(-7.6, 0), L(-9.4, 2.3), L(-5.6, 2.3), L(-3.8, 0)], 0.3))),
    k.body(k.seg(...L(-6.4, 0), ...L(10, 0), 1.5), { plate: 'A', ow: 0.42 }),
    k.heart(...L(11.4, 0), 6, 225, { plate: 'A' }),
  ]
}
export default function render() {
  return paint(parts().flat(Infinity).filter(Boolean))
}
