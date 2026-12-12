// forge/hand/bauhaus/signal-high.mjs — the signal family's four equal round-capped bars on one baseline: three lit
// in yellow, red and blue, the tallest one an unlit ghost in faint ink, so "three of four" reads on light and dark.
import { pill } from '../../styles/_bauhaus-prim.mjs'
import { compose } from '../../styles/_bauhaus-compose.mjs'
const tag = (cls, layers, op) => compose(layers, null).map(n => { n[1].class = cls; if (op) n[1]['fill-opacity'] = op; return n })

export default function render() {
  const b = (x, top) => pill(x, top, x + 3.5, 20.5)
  return [
    ...tag('wm-deco', [['ink', b(18, 2.5)]], 0.2),
    ...tag('wm-k', [['c2', b(3, 14.5)], ['c1', b(8, 10.5)], ['c3', b(13, 6.5)]]),
  ]
}
