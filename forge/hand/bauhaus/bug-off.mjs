// forge/hand/bauhaus/bug-off.mjs — bug-off: the clean bug of the set (ink head and legs, shell split yellow | red),
// simplified to four legs and no spots, crossed by the ink "-off" slash riding in its own gap.
import { half, arch, seg2 } from '../../styles/_bauhaus-prim.mjs'
import { split } from '../../styles/_bauhaus-kit.mjs'
import { compose } from '../../styles/_bauhaus-compose.mjs'
const tag = (cls, layers) => compose(layers, null).map(n => { n[1].class = cls; return n })

export default function render() {
  const shell = arch(6.5, 9, 17.5, 21, 's', 3)
  const bug = compose([
    ['ink', seg2(7.5, 12.75, 3.75, 11.25, 2.25), seg2(8, 18, 4.5, 20.25, 2.25),
      seg2(16.5, 12.75, 20.25, 11.25, 2.25), seg2(16, 18, 19.5, 20.25, 2.25),
      seg2(10.75, 6.5, 9.25, 3.75, 2), seg2(13.25, 6.5, 14.75, 3.75, 2)],
    ['ink', half(12, 9.5, 3.75, 'n')],
    ...split(shell, 'c2', 'c1', 12, 12, 90),
    ['cut', seg2(2.5, 2.5, 21.5, 21.5, 4.75)],
  ], null).map(n => { n[1].class = 'wm-k'; return n })
  return [
    ...bug,
    ...tag('wm-s', [['ink', seg2(3.25, 3.25, 20.75, 20.75, 2.5)]]),
  ]
}
