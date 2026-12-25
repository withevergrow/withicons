// forge/hand/coquette/git-pull-request-closed.mjs — two branches, the second capped by a red cross that sits on its line; the old pieces drifted apart
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'
import { mark } from '../../styles/_coquette-family.mjs'

export default function render() {
  return paint([
    k.body(k.union(k.seg(5.6, 5.4, 5.6, 18.6, 2.3), k.seg(17.6, 6, 17.6, 18.6, 2.3))),
    k.cream(k.union(k.disc(5.6, 5.2, 2.9), k.disc(5.6, 18.8, 2.9), k.disc(17.6, 18.8, 2.9))),
    mark(k, 'x', 17.6, 5.6, 3.5, 2.4),
  ].flat(Infinity).filter(Boolean))
}
