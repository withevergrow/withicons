// forge/hand/coquette/champagne-toast.mjs: two flutes meeting rim to rim, gold champagne and bubbles, red sparks at the clink
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

// local frame: origin (cx, cy), u along deg, v a quarter turn clockwise from it
const loc = (cx, cy, deg) => { const c = Math.cos(deg * Math.PI / 180), s = Math.sin(deg * Math.PI / 180); return (u, v) => [cx + u * c - v * s, cy + u * s + v * c] }
// a shape and its mirror about x = 12
const both = f => k.union(f, k.mirrorX(f, 12))

const parts = () => {
  const L = loc(6.4, 13, 20), g = pts => k.poly(pts.map(p => L(...p)), 0.4)
  const glass = g([[-3, -8.4], [3, -8.4], [2.7, -2.6], [1.3, -0.2], [-1.3, -0.2], [-2.7, -2.6]])
  const wine = k.inter(k.inset(glass, 0.75), k.rect(0, 7.4, 24, 24))
  return [
    k.gold(both(k.seg(...L(0, -0.4), ...L(0, 7.4), 1.4)), { plate: 'K', ow: 0.4 }), k.gold(both(k.seg(...L(-2.4, 7.8), ...L(2.4, 7.8), 1.8)), { plate: 'K', ow: 0.45 }),
    k.cream(glass), k.cream(k.mirrorX(glass, 12)), k.gold(both(wine), { ow: 0 }),
    k.fill(both(k.union(k.disc(9, 9.4, 0.5), k.disc(7.6, 11, 0.42), k.disc(8.6, 7.9, 0.38))), 'edge', { plate: 'A' }),
    k.satin(k.union(k.seg(12, 1.4, 12, 3, 1.4), k.seg(9, 1.6, 9.6, 2.9, 1.4), k.seg(15, 1.6, 14.4, 2.9, 1.4)), { ow: 0.35 }),
    k.bow(...L(0, 1.6), 0.46, 20), k.bow(24 - L(0, 1.6)[0], L(0, 1.6)[1], 0.46, -20),
  ]
}
export default function render() {
  return paint(parts().flat(Infinity).filter(Boolean))
}
