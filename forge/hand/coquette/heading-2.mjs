// forge/hand/coquette/heading-2.mjs — a one-piece satin H with a red 2
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.body(k.tube('M3.4 4.6 V19.4 M11.2 4.6 V19.4 M3.4 12 H11.2', 3)),
    k.satin(k.tube('M15.8 13.2 C15.8 10.4 20.6 10.4 20.6 13.3 C20.6 15.4 17 17.2 15.8 19.5 H20.9', 2.3), { plate: 'S' }),
  ].flat(Infinity).filter(Boolean))
}
