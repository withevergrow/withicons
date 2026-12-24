// forge/hand/coquette/swords.mjs — two full-length crossed swords: fullered blades, gold guards, rose grips, pearl pommels; the old blades were stubby
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'
import { rotP } from '../../styles/_coquette-family.mjs'

const sword = a => {
  const R = pts => rotP(pts, a, 12, 10.4).map(([x, y]) => [x, y + 1.6]), q = (x0, y0, x1, y1, r) => k.poly(R([[x0, y0], [x1, y0], [x1, y1], [x0, y1]]), r)
  return [
    k.rose(q(10.8, 14.6, 13.2, 21, 0.3), { plate: 'K', ow: 0.45 }),
    k.pearl(...R([[12, 21.9]])[0], 1.6, { plate: 'K', ow: 0.45 }),
    k.cream(k.poly(R([[10.1, 15.4], [10.1, 0.6], [12, -2.8], [13.9, 0.6], [13.9, 15.4]]), 0.25)),
    k.fill(k.tube(R([[12, 1.6], [12, 12.4]]), 0.8), 'c2'),
    k.gold(k.tube(R([[8.4, 15.4], [15.6, 15.4]]), 2.2), { plate: 'K', ow: 0.45 }),
  ]
}

export default function render() {
  return paint([
    sword(-45), sword(45),
  ].flat(Infinity).filter(Boolean))
}
