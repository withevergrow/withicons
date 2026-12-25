// forge/hand/coquette/tennis.mjs: a strung racket with a satin grip and a gold ball
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

// local frame: origin (cx, cy), u along deg, v a quarter turn clockwise from it
const loc = (cx, cy, deg) => { const c = Math.cos(deg * Math.PI / 180), s = Math.sin(deg * Math.PI / 180); return (u, v) => [cx + u * c - v * s, cy + u * s + v * c] }

const parts = () => {
  const L = loc(9.2, 9.2, 45)
  const [cx, cy] = L(0, 0)
  const inner = k.ellipse(cx, cy, 5.5, 4.2, 45)
  const str = [-3, -1, 1, 3].map(v => k.tube([L(-6, v), L(6, v)], 0.5)), cr = [-4.2, -2.1, 0, 2.1, 4.2].map(u => k.tube([L(u, -5), L(u, 5)], 0.5))
  return [
    k.body(k.union(k.tube([L(5, 3.6), L(10, 0.3)], 1.5), k.tube([L(5, -3.6), L(10, -0.3)], 1.5))),
    k.satin(k.seg(...L(10.2, 0), ...L(16.2, 0), 3), { plate: 'K' }),
    k.fill(k.union([12, 13.8, 15.6].map(u => k.tube([L(u, -1), L(u + 0.7, 1)], 0.6))), 'edge'),
    k.body(k.ellipse(cx, cy, 7.3, 6, 45)),
    k.cream(inner, { ow: 0.5 }), k.fill(k.inter(k.union(str, cr), k.inset(inner, 0.4)), 'c2'),
    k.gold(k.disc(18.6, 5.6, 3.2)),
    k.fill(k.inter(k.union(k.tube('M15.8 3.6 Q18.6 5 17.6 8.8', 0.65), k.tube('M19.4 2.4 Q19 5.8 21.8 7.2', 0.65)), k.disc(18.6, 5.6, 2.7)), 'edge', { plate: 'A' }),
  ]
}
export default function render() {
  return paint(parts().flat(Infinity).filter(Boolean))
}
