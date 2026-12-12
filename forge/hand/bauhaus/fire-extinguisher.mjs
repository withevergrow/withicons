// forge/hand/bauhaus/fire-extinguisher.mjs — a fire extinguisher: a red domed cylinder with a yellow label, an ink
// valve and squeeze lever on top, and an ink hose curving down to a black nozzle cone (wm-a, it sprays).
import { rr, rect, seg2, poly, stroke } from '../../styles/_bauhaus-prim.mjs'
import { compose } from '../../styles/_bauhaus-compose.mjs'
const tag = (cls, layers) => compose(layers, null).map(n => { n[1].class = cls; return n })

export default function render() {
  return [
    ...tag('wm-k', [
      ['ink', rect(9.25, 4.75, 12.25, 8.5), seg2(10.75, 4, 5, 2.5, 2), seg2(11, 5.75, 6.5, 5.75, 1.75)],
      ['c1', rr(6, 8, 15.5, 21.5, [4.75, 4.75, 1.75, 1.75])],
      ['c2', rect(6, 12.75, 15.5, 16.25)],
    ]),
    ...tag('wm-a', [
      ['ink', stroke('M12 5.5H16.5C18.25 5.5 19.25 6.5 19.25 8.25V14.5', 1.75), poly([[18.25, 14], [20.25, 14], [21.5, 18.5], [17, 18.5]], [0.9, 0.9, 0.9, 0.9])],
    ]),
  ]
}
