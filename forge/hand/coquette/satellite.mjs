// forge/hand/coquette/satellite.mjs: a satellite in orbit: blush body, two rose solar wings, a cream dish sending signal
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

// local frame: origin (cx, cy), u along deg, v a quarter turn clockwise from it
const loc = (cx, cy, deg) => { const c = Math.cos(deg * Math.PI / 180), s = Math.sin(deg * Math.PI / 180); return (u, v) => [cx + u * c - v * s, cy + u * s + v * c] }

const parts = () => {
  const L = loc(13.2, 10.8, 45)
  const q = (u0, v0, u1, v1, r) => k.poly([L(u0, v0), L(u1, v0), L(u1, v1), L(u0, v1)], r)
  const wing = s => {
    const p = q(s * 4, -2.7, s * 10.6, 2.7, 0.6)
    return k.rose(p, { detail: k.inter(k.union(k.tube([L(s * 4, 0), L(s * 10.6, 0)], 0.55), k.tube([L(s * 6.2, -3), L(s * 6.2, 3)], 0.55), k.tube([L(s * 8.4, -3), L(s * 8.4, 3)], 0.55)), p) })
  }
  const [cx, cy] = L(0, 6.6)
  return [
    k.gold(k.seg(...L(-5, 0), ...L(5, 0), 1.7)), wing(-1), wing(1),
    k.body(q(-2.7, -3.6, 2.7, 3.4, 0.9)), k.heart(...L(0, -0.3), 3, 0, { plate: 'K' }),
    k.cream(k.poly(k.circlePts(cx, cy, 3.7, -135, 45, 24), 0.35)), k.pearl(cx - 0.9, cy + 0.9, 1.1, { plate: 'K' }),
    k.satin(k.union(k.tube(k.circlePts(cx - 0.6, cy + 0.6, 3.6, 105, 165), 1.3), k.tube(k.circlePts(cx - 0.6, cy + 0.6, 6, 112, 158), 1.3)), { ow: 0.35 }),
  ]
}
export default function render() {
  return paint(parts().flat(Infinity).filter(Boolean))
}
