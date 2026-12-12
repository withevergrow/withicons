// forge/hand/bauhaus/avatar-dino.mjs: profile dino avatar, a round red head with a long rounded snout to the right, yellow back spikes, one eye, nostril and smile.
import { circle, rr, tri, dot, seg2 } from '../../styles/_bauhaus-prim.mjs'
import { compose } from '../../styles/_bauhaus-compose.mjs'
const tag = (cls, layers) => compose(layers, null).map(n => { n[1].class = cls; return n })
const RAD = Math.PI / 180
// a spike standing out of the head circle (10, 13.5, r 7) at angle a
const spike = a => {
  const p = (r, d) => [10 + r * Math.cos((a + d) * RAD), 13.5 + r * Math.sin((a + d) * RAD)]
  return tri(p(6, -17), p(10.25, 0), p(6, 17), 0.9)
}

export default function render() {
  return [
    ...tag('wm-k', [
      ['c2', spike(172), spike(209), spike(246), spike(283)],
      ['c1', circle(10, 13.5, 7), rr(10, 9.75, 22, 19, 4.5)],
      ['shadow', dot(12.5, 11.25, 1.25), dot(19.5, 12.5, 0.6), seg2(14.25, 16.25, 19.75, 16.25, 1)],
    ]),
  ]
}
