// forge/hand/coquette/table-of-contents.mjs — a rose title and entries with plump pearls for page numbers; the old lines and dots were too thin
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.rose(k.pill(2.4, 3.8, 15.4, 7), { plate: 'K' }),
    k.body(k.union(k.pill(5.4, 10.4, 15.4, 13.6), k.pill(5.4, 17, 15.4, 20.2))),
    k.pearl(19.6, 5.4, 1.75, { plate: 'A', ow: 0.5 }), k.pearl(19.6, 12, 1.75, { plate: 'A', ow: 0.5 }), k.pearl(19.6, 18.6, 1.75, { plate: 'A', ow: 0.5 }),
  ].flat(Infinity).filter(Boolean))
}
