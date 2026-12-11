// forge/hand/bauhaus/avatar-frog.mjs: green frog face, a wide head with two raised eye domes (cream whites, black pupils), a wide smile and red cheeks.
import { circle, ellipse, arc, dot } from '../../styles/_bauhaus-prim.mjs'
import { compose } from '../../styles/_bauhaus-compose.mjs'
const tag = (cls, layers) => compose(layers, null).map(n => { n[1].class = cls; return n })

export default function render() {
  return [
    ...tag('wm-k', [
      ['accent', ellipse(12, 14.75, 9.5, 6.5), circle(7.25, 8.5, 3.5), circle(16.75, 8.5, 3.5)],
      ['tint', circle(7.25, 8.5, 2), circle(16.75, 8.5, 2)],
      ['shadow', dot(7.5, 8.75, 1), dot(16.5, 8.75, 1), arc(12, 11.25, 6, 35, 145, 1.25)],
      ['c1', dot(5, 15, 1.1), dot(19, 15, 1.1)],
    ]),
  ]
}
