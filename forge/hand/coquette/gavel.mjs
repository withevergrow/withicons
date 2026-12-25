// forge/hand/coquette/gavel.mjs: a judge's gavel about to strike: rose head with blush caps, gold handle, satin sound block
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

// local frame: origin (cx, cy), u along deg, v a quarter turn clockwise from it
const loc = (cx, cy, deg) => { const c = Math.cos(deg * Math.PI / 180), s = Math.sin(deg * Math.PI / 180); return (u, v) => [cx + u * c - v * s, cy + u * s + v * c] }

const parts = () => {
  const L = loc(9, 8.8, -45)
  const q = (u0, v0, u1, v1, r) => k.poly([L(u0, v0), L(u1, v0), L(u1, v1), L(u0, v1)], r)
  return [
    k.gold(k.seg(...L(0, 1), ...L(0, 14.4), 2.5)),
    k.rose(q(-4.6, -3, 4.6, 3, 0.6), { plate: 'A' }),
    k.body(q(-6.3, -3.9, -3.4, 3.9, 1), { plate: 'A' }), k.body(q(3.4, -3.9, 6.3, 3.9, 1), { plate: 'A' }),
    k.body(k.rr(2.2, 19, 13.4, 21.8, 1.1), { plate: 'S' }), k.satin(k.rr(3.8, 17, 11.8, 19.6, 0.9)),
  ]
}
export default function render() {
  return paint(parts().flat(Infinity).filter(Boolean))
}
