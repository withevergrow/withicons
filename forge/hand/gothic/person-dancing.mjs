// forge/hand/gothic/person-dancing.mjs: a dancer in person-walking's carved stone at the same limb weight: a big head,
// one arm flung up, the far arm and the bent leg kicked back in gilt behind the body, standing on one leg.
import { G as g } from '../../styles/_gothic-kit.mjs'
import { paint } from '../../styles/_gothic-paint.mjs'

const W = 2.1

export default function render() {
  return paint([
    g.gilt(g.union(g.stroke([[13.2, 8.8], [16.8, 11], [19.8, 9.6]], W - 0.2), g.stroke([[12.4, 13.6], [15.6, 16.4], [19, 17.4]], W - 0.2))),
    g.stone(g.union(
      g.circle(14.4, 4.4, 2.45),
      g.stroke([[13.6, 8], [12.4, 13.8]], W + 0.2),
      g.stroke([[13.2, 8.8], [9.8, 7.4], [8.6, 3.2]], W),
      g.stroke([[12.4, 13.8], [10.6, 17.4], [11.2, 21], [13.2, 21]], W),
    )),
  ].flat(Infinity).filter(Boolean))
}
