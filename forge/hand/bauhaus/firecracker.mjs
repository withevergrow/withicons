// forge/hand/bauhaus/firecracker.mjs — firecracker: an upright red tube with a gold band and cream top, a curled black fuse and one yellow spark star at its tip; replaces a small tube with scattered sparks.
import { rr, rect, ellipse, stroke, poly, star } from '../../styles/_bauhaus-prim.mjs'
import { compose } from '../../styles/_bauhaus-compose.mjs'
const tag = (cls, layers) => compose(layers, null).map(n => { n[1].class = cls; return n })

export default function render() {
  return [
    ...tag('wm-k', [
      ['c1', rr(6.5, 10, 14.5, 22, 1.75)],
      ['c2', rect(6.5, 14.5, 14.5, 17.5)],
    ]),
    ...tag('wm-a', [
      ['ink', stroke('M10.5 10.5C10.5 7.25 14.5 9.25 14.5 6.75', 1.5)],
      ['c2', poly(star(16.25, 4.75, 4, 1.25, 4, -90), 0)],
    ]),
  ]
}
