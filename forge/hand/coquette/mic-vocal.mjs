// forge/hand/coquette/mic-vocal.mjs: a singer's microphone: cream mesh head, gold collar, rose handle tied with a bow
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

// local frame: origin (cx, cy), u along deg, v a quarter turn clockwise from it
const loc = (cx, cy, deg) => { const c = Math.cos(deg * Math.PI / 180), s = Math.sin(deg * Math.PI / 180); return (u, v) => [cx + u * c - v * s, cy + u * s + v * c] }

const parts = () => {
  const L = loc(12, 12, -45)
  const [bx, by] = L(6.4, 0), ball = k.disc(bx, by, 4.9)
  const mesh = [-2.6, 0, 2.6].flatMap(t => [k.tube([[bx - 6, by + t], [bx + 6, by + t]], 0.5), k.tube([[bx + t, by - 6], [bx + t, by + 6]], 0.5)])
  return [
    k.rose(k.poly([L(1.6, -2.9), L(1.6, 2.9), L(-11, 1.5), L(-11, -1.5)], 1), { plate: 'K' }),
    k.cream(ball, { plate: 'A' }), k.fill(k.inter(k.union(mesh), k.inset(ball, 0.6)), 'c2', { plate: 'A' }),
    k.gold(k.poly([L(1, -3.8), L(3, -3.8), L(3, 3.8), L(1, 3.8)], 0.8)),
    k.bow(...L(-3.6, 0), 0.56, 24),
  ]
}
export default function render() {
  return paint(parts().flat(Infinity).filter(Boolean))
}
