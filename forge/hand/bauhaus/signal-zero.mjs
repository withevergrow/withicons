// forge/hand/bauhaus/signal-zero.mjs — the signal family's four ascending bar slots as faint ink ghosts, each with only
// a round stub lit at the base (yellow, red, blue, ink), so the silhouette matches signal-high but nothing is filled.
import { pill, dot } from '../../styles/_bauhaus-prim.mjs'
import { compose } from '../../styles/_bauhaus-compose.mjs'
const tag = (cls, layers, op) => compose(layers, null).map(n => { n[1].class = cls; if (op) n[1]['fill-opacity'] = op; return n })

export default function render() {
  const b = (x, top) => pill(x, top, x + 3.5, 20.5)
  return [
    ...tag('wm-deco', [['ink', b(3, 14.5), b(8, 10.5), b(13, 6.5), b(18, 2.5)]], 0.2),
    ...tag('wm-k', [['c2', dot(4.75, 18.75, 1.75)], ['c1', dot(9.75, 18.75, 1.75)], ['c3', dot(14.75, 18.75, 1.75)], ['ink', dot(19.75, 18.75, 1.75)]]),
  ]
}
