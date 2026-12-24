// forge/hand/coquette/api.mjs: a connector block: one port in, two out, a heart at its core
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

const parts = () => {
  return [
    k.gold(k.union(k.tube('M4 12 H9', 2), k.tube('M14 8.6 H20', 2), k.tube('M14 15.4 H20', 2))),
    k.body(k.rr(6.6, 4.8, 16.2, 19.2, 2.8)),
    k.pearl(3.8, 12, 2.4, { plate: 'A' }), k.pearl(20.2, 8.6, 2.4, { plate: 'A' }), k.pearl(20.2, 15.4, 2.4, { plate: 'A' }),
    k.heart(11.4, 12.2, 5.6, 0, { plate: 'K' }),
  ]
}
export default function render() {
  return paint(parts().flat(Infinity).filter(Boolean))
}
