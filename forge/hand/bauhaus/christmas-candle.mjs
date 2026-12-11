// forge/hand/bauhaus/christmas-candle.mjs — Christmas candle: a plain blue pillar candle, ink wick, orange flame with a
// yellow core, and a green holly sprig (two big leaves, two small) with red berries at its foot, each part its own clear field.
import { rr, seg2, drop, lens, circle } from '../../styles/_bauhaus-prim.mjs'
import { compose } from '../../styles/_bauhaus-compose.mjs'
const tag = (cls, layers) => compose(layers, null).map(n => { n[1].class = cls; return n })

export default function render() {
  return [
    ...tag('wm-k', [['c3', rr(8.75, 8.75, 15.25, 19.5, [1.5, 1.5, 0, 0])]]),
    ...tag('wm-a', [
      ['ink', seg2(12, 6.75, 12, 9, 1.25)],
      ['c4', drop(12, 5, 2.25, 12, 1, 0.5)],
      ['c2', drop(12, 5.5, 1.1, 12, 3.25, 0.3)],
    ]),
    ...tag('wm-k', [
      ['accent', lens(11.5, 19.75, 3, 17.75, 2), lens(12.5, 19.75, 21, 17.75, 2), lens(12, 19.75, 6.75, 22.75, 1.25), lens(12, 19.75, 17.25, 22.75, 1.25)],
    ]),
    ...tag('wm-s', [['c1', circle(10.4, 20, 1.3), circle(13.6, 20, 1.3), circle(12, 17.9, 1.3)]]),
  ]
}
