// forge/hand/coquette/japanese-yen.mjs — a one-piece satin yen sign; the old one was a pile of overlapping rods
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.body(k.tube('M5.4 3.8 L12 12 L18.6 3.8 M12 12 V20.4 M6.4 12.4 H17.6 M6.4 16.6 H17.6', 2.9)),
  ].flat(Infinity).filter(Boolean))
}
