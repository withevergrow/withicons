// forge/hand/coquette/test-tube.mjs: a tilted glass test tube, gold lip, rose potion lying level with bubbles
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

// local frame: origin (cx, cy), u along deg, v a quarter turn clockwise from it
const loc = (cx, cy, deg) => { const c = Math.cos(deg * Math.PI / 180), s = Math.sin(deg * Math.PI / 180); return (u, v) => [cx + u * c - v * s, cy + u * s + v * c] }

const parts = () => {
  const L = loc(12, 12, -45)
  const glass = k.union(k.disc(...L(-6, 0), 3.7), k.poly([L(-6, -3.7), L(6.4, -3.7), L(6.4, 3.7), L(-6, 3.7)], 0))
  return [
    k.cream(glass), k.rose(k.inter(k.inset(glass, 0.95), k.rect(0, 11.6, 24, 24)), { plate: 'A', ow: 0 }),
    k.fill(k.union(k.disc(8.4, 14.6, 0.95), k.disc(6.4, 17.6, 0.7), k.disc(11, 13.2, 0.55)), 'edge', { plate: 'A' }),
    k.gold(k.poly([L(5.4, -4.9), L(8.2, -4.9), L(8.2, 4.9), L(5.4, 4.9)], 1), { plate: 'K' }),
    k.heart(18.8, 17.6, 3.4, 12),
  ]
}
export default function render() {
  return paint(parts().flat(Infinity).filter(Boolean))
}
