// forge/hand/coquette/loader-circle.mjs — a cream track with one glossy red arc running round it; the old ring had an accidental seam
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.cream(k.ring(12, 12, 8.2, 3.6)),
    k.satin(k.tube(k.circlePts(12, 12, 8.2, -90, 20), 3.6), { plate: 'K' }),
  ].flat(Infinity).filter(Boolean))
}
