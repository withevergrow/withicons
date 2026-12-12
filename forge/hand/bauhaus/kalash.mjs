// forge/hand/bauhaus/kalash.mjs — kalash: a round yellow brass pot with a red neck band, an orange coconut on top and
// three green mango leaves fanning out (left, right, back), so pot, coconut and leaves each read as one clear field.
import { circle, pill, drop, lens } from '../../styles/_bauhaus-prim.mjs'
import { compose } from '../../styles/_bauhaus-compose.mjs'
const tag = (cls, layers) => compose(layers, null).map(n => { n[1].class = cls; return n })

export default function render() {
  return [
    ...tag('wm-a', [
      ['accent', lens(12, 10.5, 2.5, 6.25, 2.25), lens(12, 10.5, 21.5, 6.25, 2.25), lens(12, 10.5, 12, 1.5, 2)],
      ['c4', drop(12, 7.5, 3, 12, 3.25, 1.4)],
    ]),
    ...tag('wm-k', [
      ['c2', circle(12, 16.5, 5.5)],
      ['c1', pill(7.5, 10.25, 16.5, 12.5)],
      ['tint', lens(8.75, 17.5, 10.5, 13.75, 0.6)],
    ]),
  ]
}
