// forge/hand/coquette/film.mjs: a strip of film: rose sprocket edges with cream perforations and a cream frame holding a red heart
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  const holes = [4.4, 8.2, 12, 15.8, 19.6].flatMap(x => [5.6, 18.4].map(y => k.rr(x - 1.05, y - 0.95, x + 1.05, y + 0.95, 0.5)))
  return paint([
    k.rose(k.rr(1.8, 3.2, 22.2, 20.8, 2.2), { plate: 'K', sheenBias: -14 }),
    k.fill(k.union(holes), 'c4'),
    k.cream(k.rr(3.8, 7.8, 20.2, 16.2, 1), { ow: 0.5 }),
    k.heart(12, 12.2, 5.4, 0, { plate: 'K' }),
  ].flat(Infinity).filter(Boolean))
}
