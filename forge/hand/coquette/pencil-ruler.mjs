// forge/hand/coquette/pencil-ruler.mjs — a pencil crossed over a cream ruler; the old pair were stubby blocks stacked in rows
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'
import { base, rotP } from '../../styles/_coquette-family.mjs'

const R = pts => rotP(pts, -45)

export default function render() {
  return paint([
    k.cream(k.poly(R([[8.8, -1.2], [15.2, -1.2], [15.2, 25.2], [8.8, 25.2]]), 0.9)),
    k.ink(k.union([1.2, 3.6, 6, 18, 20.4, 22.8].map((y, i) => k.tube(R([[8.9, y], [i % 3 === 1 ? 12 : 11, y]]), 0.75))), 0),
    base.pencil(k).map(p => ({ ...p, plate: 'A' })),
  ].flat(Infinity).filter(Boolean))
}
