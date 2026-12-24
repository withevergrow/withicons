// forge/hand/coquette/person-running.mjs: a runner in full stride: bow in the ponytail, clear head, rose far limbs, red shoes
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

const parts = () => {
  return [
    k.rose(k.union(k.tube('M12.6 9.4 L8.2 9 L6 12.2', 2.4), k.tube('M10.6 14.4 L9 18 L4.2 18.2', 2.7)), { plate: 'K' }),
    k.satin(k.tube('M4.4 17 L4 19.4', 2.3), { plate: 'K', ow: 0.45 }),
    k.body(k.union(k.tube('M13 9.4 L11 14.4', 4.4), k.tube('M13.6 9.4 L16.4 12.4 L20 10.8', 2.5), k.tube('M11.4 14.6 L15 16.2 L13.8 20.4', 2.8))),
    k.satin(k.tube('M13.7 21 L16 21.2', 2.3), { plate: 'K', ow: 0.45 }),
    k.rose(k.tube('M13.8 4 C11.4 2.8 9.8 4 9.8 6.6', 2.2), { plate: 'K' }),
    k.body(k.disc(16, 4.7, 2.9)),
    k.bow(13.3, 3.7, 0.42, -20),
  ]
}
export default function render() {
  return paint(parts().flat(Infinity).filter(Boolean))
}
