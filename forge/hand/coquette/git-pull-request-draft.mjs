// forge/hand/coquette/git-pull-request-draft.mjs — the second branch still a dotted line of gold beads down to its node; the old dots were specks
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.body(k.seg(5.6, 5.4, 5.6, 18.6, 2.3)),
    k.cream(k.union(k.disc(5.6, 5.2, 2.9), k.disc(5.6, 18.8, 2.9))),
    k.gold(k.union([3.8, 8.1, 12.4].map(y => k.disc(17.6, y, 1.45))), { ow: 0.45 }),
    k.satin(k.disc(17.6, 18.8, 2.9), { plate: 'K' }),
  ].flat(Infinity).filter(Boolean))
}
