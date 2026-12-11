// forge/hand/bauhaus/octopus.mjs — an octopus: a round red head with two large cream eyes and black pupils, and four
// thick red tentacles (wm-a, they wave) that curl outward at their tips.
import { circle, rr, arch, stroke, join } from '../../styles/_bauhaus-prim.mjs'
import { compose } from '../../styles/_bauhaus-compose.mjs'
const tag = (cls, layers) => compose(layers, null).map(n => { n[1].class = cls; return n })

export default function render() {
  const W = 2.5
  return [
    ...tag('wm-a', [
      ['c1', join(
        stroke('M7 12.5C6.75 16.25 2.5 16 2.5 19C2.5 21 4.75 21.75 5.75 20.25', W),
        stroke('M10.5 13C10.5 16.5 8.5 17.5 9 20.25C9.25 21.5 10.5 21.75 11 21', W),
        stroke('M13.5 13C13.5 16.5 15.5 17.5 15 20.25C14.75 21.5 13.5 21.75 13 21', W),
        stroke('M17 12.5C17.25 16.25 21.5 16 21.5 19C21.5 21 19.25 21.75 18.25 20.25', W),
      )],
    ]),
    ...tag('wm-k', [
      ['c1', arch(5, 2.5, 19, 15, 'n', 3.5)],
      ['tint', circle(9.25, 9.25, 2), circle(14.75, 9.25, 2)],
      ['shadow', circle(9.75, 9.5, 1), circle(15.25, 9.5, 1)],
    ]),
  ]
}
