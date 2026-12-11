// forge/hand/gothic/shrimp.mjs: a shrimp curled in a C (opening left): a segmented ruby glass body tapering from the
// head at the top round to a gold glass fan tail at the bottom left, long gilt antennae sweeping back, one eye.
import { G as g } from '../../styles/_gothic-kit.mjs'
import { paint } from '../../styles/_gothic-paint.mjs'

// a thick tapering stroke: circles along a Catmull-Rom spine with radii r
function plume(pts, rs, step = 0.18) {
  const out = []
  for (let i = 0; i + 1 < pts.length; i++) {
    const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)]
    const n = Math.ceil(Math.hypot(p2[0] - p1[0], p2[1] - p1[1]) / step)
    for (let k = 0; k < n; k++) {
      const t = k / n, t2 = t * t, t3 = t2 * t
      const f = j => 0.5 * ((2 * p1[j]) + (-p0[j] + p2[j]) * t + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * t2 + (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3[j]) * t3)
      out.push(g.circle(f(0), f(1), rs[i] + (rs[i + 1] - rs[i]) * t))
    }
  }
  return g.union(...out)
}

const C = [11.6, 12.4], RAD = Math.PI / 180
const on = (a, r) => [C[0] + r * Math.cos(a * RAD), C[1] + r * Math.sin(a * RAD)]

export default function render() {
  const angs = [-125, -80, -40, 0, 40, 80, 118]
  const body = plume(angs.map(a => on(a, 6)), [3.1, 3.2, 3, 2.7, 2.3, 1.9, 1.5])
  const segs = [-58, -20, 20, 60, 99].map(a => [on(a, 2.2), on(a, 9.8)])
  const fan = g.path('M6 17.4 L2.4 15 C1.8 16.8 2 19 3.2 20.4 L6.6 18.8 Z M6.4 18.4 L4.2 21.6 C5.8 22.2 7.6 22 8.8 21 L7.4 18.2 Z')
  return paint([
    g.gilt(g.union(g.stroke([[7.6, 5.6], [5.4, 3], [2, 2.6]], 0.6), g.stroke([[7.6, 6.6], [4.2, 6], [1.8, 7.6]], 0.6)), { thin: true, outline: 0.28, glint: false }),
    g.glass(fan, 'c3', { outline: 0.4, tracery: [[[2.4, 17.6], [6, 17.9]], [[6.2, 21.6], [7, 18.6]]], glint: false }),
    g.stone(g.union(g.seg(10.4, 13.6, 8.6, 14.6, 0.7), g.seg(9.8, 11.4, 7.8, 11.8, 0.7), g.seg(11.2, 15.6, 9.8, 17.2, 0.7)), { thin: true, outline: 0.3 }),
    g.glass(body, 'c1', { tracery: segs, glow: 0.24 }),
    g.recess(g.circle(9.2, 6.6, 0.65), { outline: 0 }),
    g.shine(g.dot(9, 6.4, 0.22), { op: 0.9 }),
  ].flat(Infinity).filter(Boolean))
}
