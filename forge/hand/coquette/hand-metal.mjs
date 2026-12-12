// forge/hand/coquette/hand-metal.mjs — the rock-on horns: a blush fist with the index and pinky raised tall, the middle and ring fingers curled as two knuckles, the thumb folded across them, and a rose cuff with pearls and a small bow; replaces a U-shaped hand that read as a glove or a heart.
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([[
    k.body(k.pill(5.8, 2.2, 9.2, 13)),
    k.body(k.pill(15, 3.8, 18.2, 13)),
    k.body(k.rr(5.8, 10.2, 18.2, 20.6, [1.6, 1.6, 3.6, 3.6])),
    k.body(k.pill(9.2, 9, 12.2, 14)),
    k.body(k.pill(12.2, 9, 15.2, 14)),
    k.body(k.pill(5, 13.6, 14.6, 16.8)),
    k.rose(k.rr(6.8, 19.4, 17.2, 22.4, 1), { plate: 'K' }),
    k.pearls('M8.6 20.9 H15.4', 0.55),
  ]].flat(Infinity).filter(Boolean))
}
