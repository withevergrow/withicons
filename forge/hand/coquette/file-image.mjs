// forge/hand/coquette/file-image.mjs: the cream page printed with a gold sun and two rose hills
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'
import { base } from '../../styles/_coquette-family.mjs'

export default function render() {
  const m = k.rr(7.1, 10.4, 16.9, 18.8, 0.9)
  return paint([
    base.file(k),
    k.cream(m, { ow: 0.5 }),
    k.gold(k.disc(14.4, 12.7, 1.15), { plate: 'A', ow: 0.35 }),
    k.rose(k.inter(k.poly([[5.6, 20], [10.4, 12.8], [13.4, 16.8], [14.6, 15.6], [18.6, 20]], 0.6), k.inset(m, 0.2)), { plate: 'A', ow: 0.42 }),
    base.fileBow(k),
  ].flat(Infinity).filter(Boolean))
}
