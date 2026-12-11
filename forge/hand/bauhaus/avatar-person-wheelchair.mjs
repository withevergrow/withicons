// forge/hand/bauhaus/avatar-person-wheelchair.mjs: a person seated in a wheelchair, side view facing right: skin head with brown hair, a blue shirt torso and legs, a big ink wheel ring with hub, a push handle and a small caster.
import { circle, segment, rr, ring, dot, bar, seg2, join } from '../../styles/_bauhaus-prim.mjs'
import { compose } from '../../styles/_bauhaus-compose.mjs'
const tag = (cls, layers) => compose(layers, null).map(n => { n[1].class = cls; return n })
// the avatar roles and defaults the people avatars use: skin c1, hair c2, clothing c4
const HEX = { c1: '#EEBF98', c2: '#6E4428', c4: '#2A6BC2' }

export default function render() {
  const nodes = tag('wm-k', [
    ['ink', bar([[5, 6.5], [5.75, 8], [6.75, 14.5]], 1.75), ring(9.5, 16.25, 5.5, 3.75), dot(9.5, 16.25, 1.25), circle(18, 20.5, 1.5), bar([[13.5, 15.5], [16.75, 17.25], [18, 20.5]], 1.5)],
    ['cut', circle(10, 4.5, 3.25), rr(7, 7.25, 13, 14.75, 2.75), seg2(10, 12.5, 15.75, 12.5, 4.5), seg2(15.75, 12.5, 17.25, 18, 4.5)],
    ['c4', rr(7.75, 8, 12.25, 14.25, [2.25, 2.25, 0, 1.5]), seg2(10, 12.5, 15.75, 12.5, 3.25), seg2(15.75, 12.5, 17, 18.5, 3)],
    ['c1', circle(10, 4.5, 2.5)],
    ['c2', segment(10, 4.5, 2.5, 160, 380)],
  ])
  for (const n of nodes) { const m = n[1].fill.match(/--with-bauhaus-(c1|c2|c4),/); if (m) n[1].fill = `var(--with-bauhaus-${m[1]}, ${HEX[m[1]]})` }
  return nodes
}
