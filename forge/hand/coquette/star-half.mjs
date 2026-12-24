// forge/hand/coquette/star-half.mjs — a full-size cream star with its left half filled in ribbon-red satin
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

const STAR = k.star(12, 12.8, 10.6, 5.1, 1)

export default function render() {
  return paint([
    k.cream(STAR),
    k.satin(k.inter(STAR, k.rect(0, 0, 12.3, 24)), { plate: 'K' }),
  ].flat(Infinity).filter(Boolean))
}
