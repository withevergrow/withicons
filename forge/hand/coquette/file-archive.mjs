// forge/hand/coquette/file-archive.mjs: the cream page with a gold zipper running down from its top edge to a big ribbon-red pull
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'
import { base } from '../../styles/_coquette-family.mjs'

export default function render() {
  const teeth = [4.3, 6.2, 8.1, 10].map((y, i) => k.rr(i % 2 ? 11.2 : 9.6, y - 0.85, i % 2 ? 13.6 : 12, y + 0.85, 0.4))
  return paint([
    base.file(k),
    k.gold(k.union(teeth), { ow: 0.36 }),
    k.satin(k.cut(k.rr(8.9, 11.6, 14.3, 18.8, 1.9), k.rr(10.6, 14.6, 12.6, 17.1, 0.8)), { plate: 'A', ow: 0.55 }),
    base.fileBow(k),
  ].flat(Infinity).filter(Boolean))
}
