// forge/hand/coquette/store.mjs: a little shop: a scalloped awning in rose and cream stripes, a display window and a ribbon-red door with a pearl knob
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  const X = [1.8, 5.88, 9.96, 14.04, 18.12, 22.2]
  const strip = i => k.union(k.rect(X[i], 7.6, X[i + 1], 9.4), k.disc((X[i] + X[i + 1]) / 2, 9.4, 2.04))
  const roof = k.poly([[4, 2.6], [20, 2.6], [22.2, 7.6], [22.2, 9.6], [1.8, 9.6], [1.8, 7.6]], 0.7)
  const awn = i => k.union(strip(i), k.inter(roof, k.poly([[X[i] + (12 - X[i]) * 0.2, 2], [X[i + 1] + (12 - X[i + 1]) * 0.2, 2], [X[i + 1], 7.6], [X[i], 7.6]], 0)))
  return paint([
    k.body(k.rr(3.6, 8, 20.4, 21.6, [0, 0, 1.6, 1.6])),
    k.cream(k.rr(5.6, 13.4, 11.4, 18.4, 0.8), { ow: 0.55 }),
    k.satin(k.rr(13.4, 13, 18.4, 21.4, [2.4, 2.4, 0, 0]), { plate: 'A' }),
    k.pearl(14.8, 17.6, 0.6, { plate: 'A' }),
    [1, 3].map(i => k.cream(awn(i), { ow: 0.5 })),
    [0, 2, 4].map(i => k.rose(awn(i), { plate: 'K', ow: 0.5 })),
  ].flat(Infinity).filter(Boolean))
}
