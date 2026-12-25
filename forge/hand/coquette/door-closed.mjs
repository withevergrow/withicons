// forge/hand/coquette/door-closed.mjs: a panelled blush door in its rose frame, gold knob and step, a bow for a knocker
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

const parts = () => {
  return [
    k.rose(k.rr(3.8, 2.4, 20.2, 21.4, [2.4, 2.4, 0.6, 0.6]), { plate: 'K' }),
    k.body(k.rr(6, 4.6, 18, 21.2, [1.2, 1.2, 0.3, 0.3]), { plate: 'A' }),
    k.rose(k.rr(8, 6.6, 16, 12, 0.9), { ow: 0.45 }), k.rose(k.rr(8, 15.2, 16, 19, 0.9), { ow: 0.45 }),
    k.gold(k.disc(16, 13.6, 1.15)),
    k.gold(k.rr(2.2, 19.9, 21.8, 22.1, 1), { plate: 'K' }),
    k.bow(12, 8.6, 0.6, 0, { plate: 'A' }),
  ]
}
export default function render() {
  return paint(parts().flat(Infinity).filter(Boolean))
}
