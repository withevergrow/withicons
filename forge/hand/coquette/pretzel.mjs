// forge/hand/coquette/pretzel.mjs — a classic pretzel knot in thick blush satin with a fine outline: a round belly, two top
// lobes, arms that cross over in the middle (the under arm breaks beneath) and pressed-on ends, plus four pearl-white salt grains.
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

// Catmull-Rom through the points, sampled densely
function spline(pts, n = 10) {
  const out = []
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)]
    for (let j = 0; j < n; j++) {
      const t = j / n, t2 = t * t, t3 = t2 * t
      out.push([0, 1].map(c => 0.5 * (2 * p1[c] + (-p0[c] + p2[c]) * t + (2 * p0[c] - 5 * p1[c] + 4 * p2[c] - p3[c]) * t2 + (-p0[c] + 3 * p1[c] - 3 * p2[c] + p3[c]) * t3)))
    }
  }
  out.push(pts[pts.length - 1])
  return out
}

export default function render() {
  const W = 2.9
  const rope = spline([[6.2, 15.6], [9, 12.8], [12, 10.2], [14.8, 7.4], [17, 4.2], [20.2, 5.6], [21, 9.6], [19.4, 15], [15.6, 19.4], [12, 20.4], [8.4, 19.4], [4.6, 15], [3, 9.6], [3.8, 5.6], [7, 4.2], [9.2, 7.4], [12, 10.2], [15, 12.8], [17.8, 15.6]])
  const over = k.seg(10.2, 12.2, 13.8, 8.2, W)
  const under = k.seg(10.4, 8.4, 13.6, 12, W + 0.6)
  const body = k.cut(k.tube(rope, W), k.inter(k.grow(over, 0.7), under))
  const salt = k.union(k.ellipse(5.3, 4.7, 0.85, 0.6, -20), k.ellipse(18.7, 4.7, 0.85, 0.6, 20), k.ellipse(20.4, 12.4, 0.85, 0.6, 75), k.ellipse(9.4, 19.8, 0.85, 0.6, 15))
  return paint([
    k.body(body, { ow: 0.5 }),
    { f: salt, mat: 'pearl', plate: 'K', ow: 0.28, noShadow: true },
  ].flat(Infinity).filter(Boolean))
}
