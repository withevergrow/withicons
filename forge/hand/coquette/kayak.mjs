// forge/hand/coquette/kayak.mjs — a red kayak seen from above on the diagonal, cream cockpit rim and deck lines, crossed by a gold double-bladed paddle
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'
import { rotP } from '../../styles/_coquette-family.mjs'

export default function render() {
  const R = p => rotP(p, 45), T = (d, w) => k.tube(R(k.along(d, 0.5)), w)
  const hull = R([...k.along('M12 -1.6 C15 3 16 7.6 16 12 C16 16.4 15 21 12 25.6', 0.5), ...k.along('M12 25.6 C9 21 8 16.4 8 12 C8 7.6 9 3 12 -1.6', 0.5)])
  const oval = (a, b) => k.poly(R(Array.from({ length: 40 }, (_, i) => [12 + a * Math.cos(i * Math.PI / 20), 12 + b * Math.sin(i * Math.PI / 20)])), 0)
  return paint([
    k.satin(k.poly(hull, 0.3), { plate: 'K' }),
    k.fill(k.union(T('M12 1.8 V5.2', 0.9), T('M12 18.8 V22.2', 0.9)), 'c1'),
    k.cream(oval(2.9, 4.7), { ow: 0.45 }),
    k.ink(oval(1.8, 3.5), 0),
    k.gold(k.tube('M5.4 5.4 L18.6 18.6', 1.7)),
    k.rose(k.union(k.ellipse(4.4, 4.4, 3.4, 1.9, 45), k.ellipse(19.6, 19.6, 3.4, 1.9, 45))),
  ].flat(Infinity).filter(Boolean))
}
