// forge/hand/bauhaus/mithai-box.mjs: an open blue sweet box with a cream rim, three big distinct sweets sitting in it: a yellow kaju diamond, an orange round laddoo and a red square barfi.
import { rr, poly, circle, pill, rot, dot } from '../../styles/_bauhaus-prim.mjs'
import { compose } from '../../styles/_bauhaus-compose.mjs'
const tag = (cls, layers) => compose(layers, null).map(n => { n[1].class = cls; return n })

export default function render() {
  return [
    ...tag('wm-a', [
      ['c2', poly([[6, 6.5], [9.75, 10.25], [6, 14], [2.25, 10.25]], 1)],
      ['c4', circle(12, 9.75, 3.5)],
      ['c1', rr(14.75, 6.25, 21, 12.5, 1.25)],
      ['tint', dot(17.875, 9.375, 0.9), dot(10.75, 8.5, 0.75)],
    ]),
    ...tag('wm-k', [
      ['cut', rr(1, 11.75, 23, 23, 2.5)],
      ['c3', rr(2.25, 13, 21.75, 21.75, [1, 1, 2.75, 2.75])],
      ['tint', pill(2.25, 13, 21.75, 14.75)],
    ]),
  ]
}
