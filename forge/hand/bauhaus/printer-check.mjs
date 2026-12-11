// forge/hand/bauhaus/printer-check.mjs: a blue printer (narrow top cover over a wide body with a cream status light) feeding out one red sheet that carries a bold cream check; replaces a busy stack of frames, tray and badge.
import { rr, circle, bar } from '../../styles/_bauhaus-prim.mjs'
import { compose } from '../../styles/_bauhaus-compose.mjs'
const tag = (cls, layers) => compose(layers, null).map(n => { n[1].class = cls; return n })

export default function render() {
  return [
    ...tag('wm-k', [
      ['c3', rr(6, 2.5, 18, 8, [1.5, 1.5, 0, 0]), rr(2, 7, 22, 17, 3)],
      ['tint', circle(18.75, 10.25, 1.1)],
      ['cut', rr(4.75, 11.75, 19.25, 23, 2)],
    ]),
    ...tag('wm-a', [
      ['c1', rr(6, 13, 18, 22.5, 1.5)],
      ['tint', bar([[8.75, 17.5], [11, 19.75], [15.25, 15.5]], 2)],
    ]),
  ]
}
