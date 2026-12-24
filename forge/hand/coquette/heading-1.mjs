// forge/hand/coquette/heading-1.mjs — a one-piece satin H with a red 1; the old H was three sticks laid over each other
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.body(k.tube('M3.6 4.6 V19.4 M11.6 4.6 V19.4 M3.6 12 H11.6', 3)),
    k.satin(k.tube('M16.4 12.9 L18.8 11.2 V19.5', 2.4), { plate: 'S' }),
  ].flat(Infinity).filter(Boolean))
}
