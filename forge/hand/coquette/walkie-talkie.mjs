// forge/hand/coquette/walkie-talkie.mjs — a two-way radio: stubby rose antenna, gold channel knob, cream display, talk button and speaker grille
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.rose(k.tube('M8.4 9 V2.8', 2.7)),
    k.gold(k.rr(13.4, 4.8, 16.8, 9, 0.9)),
    k.satin(k.pill(3.9, 11.4, 6.4, 16.4)),
    k.body(k.rr(5.2, 7, 18.8, 22.2, 2.8)),
    k.cream(k.rr(7.4, 9.2, 16.6, 13.2, 1), { ow: 0.5 }),
    k.fill(k.union(k.seg(9.4, 11.9, 9.4, 11.5, 1.1), k.seg(11.2, 11.9, 11.2, 11, 1.1), k.seg(13, 11.9, 13, 10.5, 1.1)), 'c3'),
    k.ink('M9 15.6 H15 M9 17.7 H15 M9 19.8 H15', 0.95, { plate: 'A' }),
  ].flat(Infinity).filter(Boolean))
}
