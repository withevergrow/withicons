// forge/hand/coquette/hand.mjs: an open palm with five clear fingers, a rose cuff and a string of pearls
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

const parts = () => {
  return [
    k.rose(k.rr(7.6, 18.6, 18, 22.4, 1.2), { plate: 'K' }),
    k.body(k.union(k.tube('M8.9 13 L8 6', 3), k.tube('M12 12 V3.6', 3), k.tube('M15.1 12 L15.8 4.8', 3), k.tube('M17.6 14 L19.2 8.4', 2.8), k.tube('M9.6 17 C7 16.4 5 14.4 3.8 12.2', 3.1), k.rr(7.4, 10.4, 18.6, 20, [2, 2, 4, 4]))),
    k.ink('M10.4 16.6 C11.8 14.6 14 13.8 16.2 14', 0.8),
    k.pearls('M8.2 19.4 H17.4', 0.85, { plate: 'K' }),
  ]
}
export default function render() {
  return paint(parts().flat(Infinity).filter(Boolean))
}
