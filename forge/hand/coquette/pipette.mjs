// forge/hand/coquette/pipette.mjs: an eye dropper: satin bulb, gold collar, a glass tube of rose serum and its drop
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

// local frame: origin (cx, cy), u along deg, v a quarter turn clockwise from it
const loc = (cx, cy, deg) => { const c = Math.cos(deg * Math.PI / 180), s = Math.sin(deg * Math.PI / 180); return (u, v) => [cx + u * c - v * s, cy + u * s + v * c] }

const parts = () => {
  const L = loc(12, 12, -45)
  const glass = k.poly([L(3.4, -2.2), L(3.4, 2.2), L(-5, 2.2), L(-7, 1), L(-10, 0.9), L(-10, -0.9), L(-7, -1), L(-5, -2.2)], 0.35)
  return [
    k.cream(glass), k.rose(k.inter(k.inset(glass, 0.75), k.poly([L(-1.2, -4), L(-1.2, 4), L(-12, 4), L(-12, -4)], 0)), { plate: 'K', ow: 0 }),
    k.satin(k.union(k.disc(...L(8.2, 0), 3), k.seg(...L(5, 0), ...L(8, 0), 4.6)), { plate: 'A' }),
    k.gold(k.poly([L(3, -3.7), L(5.2, -3.7), L(5.2, 3.7), L(3, 3.7)], 0.8)),
    k.satin(k.path('M3.2 17.6 C4.6 19.2 5 20 5 20.7 A1.8 1.8 0 0 1 1.4 20.7 C1.4 20 1.8 19.2 3.2 17.6 Z'), { plate: 'K', ow: 0.45 }),
  ]
}
export default function render() {
  return paint(parts().flat(Infinity).filter(Boolean))
}
