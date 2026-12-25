// forge/hand/coquette/heading-3.mjs — a one-piece satin H with a red 3
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.body(k.tube('M3.4 4.6 V19.4 M11.2 4.6 V19.4 M3.4 12 H11.2', 3)),
    k.satin(k.tube('M15.9 12 C17 10.6 20.4 10.9 20.4 13.1 C20.4 14.6 19.2 15.2 18 15.2 C19.6 15.2 20.8 16 20.8 17.4 C20.8 19.8 16.8 20.1 15.6 18.4', 2.25), { plate: 'S' }),
  ].flat(Infinity).filter(Boolean))
}
