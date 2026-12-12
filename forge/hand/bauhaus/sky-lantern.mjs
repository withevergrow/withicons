// forge/hand/bauhaus/sky-lantern.mjs: a red paper sky lantern, wide rounded top tapering down, two ink ribs, a yellow glow band at the open base and a small orange flame below (wm-a).
import { poly, seg2, drop } from '../../styles/_bauhaus-prim.mjs'
import { compose } from '../../styles/_bauhaus-compose.mjs'
const tag = (cls, layers) => compose(layers, null).map(n => { n[1].class = cls; return n })

export default function render() {
  return [
    ...tag('wm-k', [
      ['c1', poly([[4.5, 2.5], [19.5, 2.5], [16.75, 16.5], [7.25, 16.5]], [5.5, 5.5, 1, 1])],
      ['c2', poly([[6.42, 12.5], [17.58, 12.5], [16.75, 16.5], [7.25, 16.5]], [0, 0, 1, 1])],
      ['shadow', seg2(9.5, 4.75, 10.25, 10.25, 1), seg2(14.5, 4.75, 13.75, 10.25, 1)],
    ]),
    ...tag('wm-a', [
      ['c4', drop(12, 18.5, 1.75, 12, 14.75, 0.4)],
    ]),
  ]
}
