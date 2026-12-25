// forge/hand/coquette/shankh.mjs: a conch: stacked cream whorls, a long blush-lipped mouth, gold bands with a pearl
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

// local frame: origin (cx, cy), u along deg, v a quarter turn clockwise from it
const loc = (cx, cy, deg) => { const c = Math.cos(deg * Math.PI / 180), s = Math.sin(deg * Math.PI / 180); return (u, v) => [cx + u * c - v * s, cy + u * s + v * c] }

const parts = () => {
  const L = loc(12.4, 11, 24)
  const P = pts => k.poly(pts.map(p => L(...p)), 0.5)
  const bez = (a, b, c, d) => Array.from({ length: 13 }, (_, i) => { const t = i / 12, m = 1 - t; return [0, 1].map(j => m * m * m * a[j] + 3 * m * m * t * b[j] + 3 * m * t * t * c[j] + t * t * t * d[j]) })
  const e = (u, v, a, b) => k.ellipse(...L(u, v), a, b, 24)
  return [
    k.cream(e(0, -9, 1.5, 1.7)), k.cream(e(0, -7.4, 2.9, 2)), k.gold(e(0, -5.8, 4.3, 2.2), { plate: 'K' }), k.cream(e(0, -4.8, 5.4, 2.6)),
    k.cream(P([...bez([-7, -1.6], [-7.6, 4], [-3.4, 7.6], [-0.8, 12]), ...bez([0.8, 12], [3, 8.6], [7.6, 4.4], [7, -1.6]), ...bez([7, -1.6], [5.4, -5], [-5.4, -5], [-7, -1.6])])),
    k.rose(P([...bez([5.4, -0.6], [6.2, 3.6], [3, 7.2], [0.7, 10.4]), ...bez([0.7, 10.4], [0, 6.4], [1.6, 1.6], [5.4, -0.6])])),
    k.fill(P([...bez([4.5, 1.6], [4.4, 4], [2.6, 6.2], [1.4, 8]), ...bez([1.4, 8], [1.4, 5.4], [2.4, 3], [4.5, 1.6])]), 'c3', { plate: 'A' }),
    k.ink(k.union(k.tube(bez([-6, 0.8], [-4.4, -0.8], [-1.4, -1.4], [1.6, -1.2]).map(p => L(...p)), 0.7), k.tube(bez([-5, 4], [-3.6, 2.6], [-2, 2], [0, 1.9]).map(p => L(...p)), 0.7)), 0),
  ]
}
export default function render() {
  return paint(parts().flat(Infinity).filter(Boolean))
}
