// forge/hand/coquette/heart-crack.mjs — a blush heart split into two clean halves that lean apart
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

const pts = [[11.4, -2], [11.4, 7.4], [9.2, 10.6], [13.4, 13.2], [10.6, 16.6], [12, 26]], H = k.heartShape(12, 12.4, 19.6)
const soft = f => k.grow(k.inset(f, 0.45), 0.45)

export default function render() {
  return paint([
    k.body(k.move(soft(k.inter(H, k.path(`M${pts.map(p => p.join(' ')).join(' L')} L-4 26 L-4 -2 Z`))), -0.6, 0)),
    k.body(k.move(soft(k.inter(H, k.path(`M${pts.map(p => p.join(' ')).join(' L')} L28 26 L28 -2 Z`))), 0.8, 0)),
  ].flat(Infinity).filter(Boolean))
}
