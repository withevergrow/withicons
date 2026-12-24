// forge/hand/coquette/bluetooth.mjs: the rune in one even satin ribbon with crisp corners, nothing tied on it
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.body(k.tube('M6.2 7.2 L17.6 16.7 L12 21.4 V2.6 L17.6 7.3 L6.2 16.8', 3)),
  ].flat(Infinity).filter(Boolean))
}
