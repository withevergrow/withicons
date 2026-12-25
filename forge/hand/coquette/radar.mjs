// forge/hand/coquette/radar.mjs: a round radar scope: cream face, rose range rings, a satin sweep and two blips
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

const parts = () => {
  const face = k.disc(12, 12, 7.7)
  const sweep = k.poly([[12, 12], ...k.circlePts(12, 12, 7.7, -80, -25, 14)], 0)
  return [
    k.body(k.disc(12, 12, 9.8)), k.cream(face, { ow: 0.5 }),
    k.fill(k.union(k.ring(12, 12, 5.1, 0.7), k.ring(12, 12, 2.5, 0.7), k.seg(4.9, 12, 19.1, 12, 0.55), k.seg(12, 4.9, 12, 19.1, 0.55)), 'c2'),
    k.satin(k.inter(sweep, k.inset(face, 0.4)), { plate: 'A' }),
    k.gold(k.disc(12, 12, 1.3)),
    k.heart(8.2, 8.6, 2.9, 0, { plate: 'A' }), k.pearl(15, 15.8, 1.05, { plate: 'A' }),
  ]
}
export default function render() {
  return paint(parts().flat(Infinity).filter(Boolean))
}
