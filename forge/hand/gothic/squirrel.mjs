// forge/hand/gothic/squirrel.mjs: a red squirrel sitting side-on facing left: ruby glass body and head with a pointed
// stone-lined ear and an eye, a big S-curved bushy tail of gold glass standing apart behind it, holding a gilt acorn.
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

export default function render() {
  const tail = plume([[13.2, 18.6], [17.4, 16.4], [18.6, 11.6], [16.4, 7.6], [17, 4.2], [20.2, 3.4]], [2.2, 3, 3.1, 2.5, 1.9, 1.2])
  const body = g.union(g.ellipse(10.2, 15.4, 4.3, 4.7), g.circle(7, 9.2, 3), g.ellipse(4.6, 10.1, 1.8, 1.4), g.rr(7.4, 18.8, 13.6, 20.8, 1))
  return paint([
    g.glass(tail, 'c3', { tracery: [[[14, 19], [17, 14.6], [17.2, 10], [15.6, 6.4]], [[18.6, 16], [20, 11.6]], [[17.4, 5.2], [19.6, 3.6]]], glow: 0.25 }),
    g.cut(g.grow(body, 0.75)),
    g.glass(body, 'c1', { tracery: [[[3, 12.8], [12, 12.8]]], glow: 0.22 }),
    g.stone(g.path('M6.8 6.9 L8.2 3.3 L9.8 7.2 Z'), { thin: true, outline: 0.35 }),
    g.gilt(g.ellipse(5.2, 15.4, 1.55, 1.9), { thin: true, outline: 0.35 }),
    g.stone(g.union(g.rr(3.4, 12.8, 7, 14.4, 0.8), g.seg(5.2, 12.6, 5.6, 11.6, 0.5)), { thin: true, outline: 0.35 }),
    g.recess(g.circle(6.4, 8.7, 0.6), { outline: 0 }),
    g.shine(g.dot(6.2, 8.5, 0.2), { op: 0.9 }),
  ].flat(Infinity).filter(Boolean))
}
