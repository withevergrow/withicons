// forge/hand/coquette/wand-sparkles.mjs: a slim satin wand with gold ferrules and three gold sparkles off its tip
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'
import { twinkle } from '../../styles/_coquette-family.mjs'

// local frame: origin (cx, cy), u along deg, v a quarter turn clockwise from it
const loc = (cx, cy, deg) => { const c = Math.cos(deg * Math.PI / 180), s = Math.sin(deg * Math.PI / 180); return (u, v) => [cx + u * c - v * s, cy + u * s + v * c] }

const parts = () => {
  const L = loc(3.8, 20.2, -45)
  return [
    k.rose(k.seg(...L(0.6, 0), ...L(13, 0), 3.2), { plate: 'K' }),
    k.cream(k.inter(k.seg(...L(0.6, 0), ...L(13, 0), 3.2), k.poly([L(10.4, -3), L(16, -3), L(16, 3), L(10.4, 3)], 0))),
    k.gold(k.poly([L(9.4, -2), L(10.9, -2), L(10.9, 2), L(9.4, 2)], 0.4), { plate: 'K' }),
    { ...twinkle(k, 17.4, 5.8, 4.9), plate: 'A' }, { ...twinkle(k, 9, 5.2, 2.7), plate: 'A' }, { ...twinkle(k, 20, 14.4, 2.7), plate: 'A' },
    k.bow(...L(4.6, 0), 0.5, 20),
  ]
}
export default function render() {
  return paint(parts().flat(Infinity).filter(Boolean))
}
