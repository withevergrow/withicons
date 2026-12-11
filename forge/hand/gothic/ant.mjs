// forge/hand/gothic/ant.mjs: an ant side-on facing right: three ruby glass segments (abdomen, thorax, head) joined by
// an iron waist, six iron legs (the far three in grey) as thick even tubes, and gilt bent antennae that wiggle (wm-a).
import { G as g } from '../../styles/_gothic-kit.mjs'
import { paint } from '../../styles/_gothic-paint.mjs'

export default function render() {
  const legs = (pts, w = 1) => g.stroke(pts, w)
  return paint([
    g.iron(g.union(
      legs([[11.4, 13.2], [9.6, 15.6], [8.4, 20.2]]),
      legs([[13, 13.4], [14, 16.6], [14.2, 20.4]]),
      legs([[14.8, 13], [18.6, 14.6], [21, 18.4]]),
    ), { outline: 0.3, role: 'edge' }),
    g.gilt(g.union(g.stroke([[17.8, 8.6], [18.6, 5], [21.6, 3.4]], 0.85), g.stroke([[16.6, 8.8], [15.6, 5.2], [13.2, 3.6]], 0.85)), { thin: true, outline: 0.32, glint: false, plate: 'A' }),
    g.iron(g.union(
      legs([[10.8, 13.6], [7.6, 15.6], [5.8, 20.2]]),
      legs([[12.6, 14], [11.8, 17.2], [11, 20.6]]),
      legs([[14.4, 13.6], [17, 15.8], [17.8, 20.4]]),
    ), { outline: 0.3 }),
    g.iron(g.union(g.seg(8.6, 12.6, 11.6, 12.6, 1.4), g.seg(13.4, 12.2, 16, 11.4, 1.4)), { outline: 0.3 }),
    g.glass(g.ellipse(6, 12.8, 4, 3.2), 'c1', { tracery: [[[5, 9.4], [4.4, 16.2]], [[7.6, 9.6], [7.2, 16]]], glow: 0.22 }),
    g.glass(g.ellipse(12.6, 12.4, 2.5, 1.9), 'c1', { glow: 0.22 }),
    g.glass(g.circle(17.4, 11, 2.4), 'c1', { glow: 0.22 }),
    g.recess(g.circle(18.3, 10.5, 0.6), { outline: 0 }),
    g.shine(g.dot(18.1, 10.3, 0.2), { op: 0.9 }),
  ].flat(Infinity).filter(Boolean))
}
