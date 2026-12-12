// forge/hand/bauhaus/flag-checkered.mjs — chequered flag: a red-edged flag on a black pole carrying a clear 4 x 3 black and cream checker; replaces a blue flag with a few stray squares.
import { pill, rr, rect, circle, join } from '../../styles/_bauhaus-prim.mjs'
import { compose } from '../../styles/_bauhaus-compose.mjs'
const tag = (cls, layers) => compose(layers, null).map(n => { n[1].class = cls; return n })

export default function render() {
  const x0 = 7.25, y0 = 4.5, w = 3.25, h = 2.75
  const dark = [], light = []
  for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) {
    const cell = rect(x0 + c * w, y0 + r * h, x0 + (c + 1) * w, y0 + (r + 1) * h);
    ((r + c) % 2 ? light : dark).push(cell)
  }
  return [
    ...tag('wm-k', [
      ['c1', rr(6.25, 3.5, 21.5, 13.75, [0, 1.75, 1.75, 0])],
      ['shadow', join(...dark)],
      ['tint', join(...light)],
    ]),
    ...tag('wm-a', [
      ['ink', pill(3.75, 3, 6.25, 21.75)],
      ['c2', circle(5, 2.75, 1.75)],
    ]),
  ]
}
