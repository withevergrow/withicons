// forge/hand/coquette/baby.mjs: a bald little face with one curl, soft ears and a bow
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

const parts = () => {
  return [
    k.rose(k.union(k.disc(3.6, 13, 2.2), k.disc(20.4, 13, 2.2)), { plate: 'K' }),
    k.body(k.disc(12, 12.6, 8.8)),
    k.ink('M12 4.2 C14.6 4.4 14.6 7.6 12.4 7.4 C11.2 7.2 11.4 5.9 12.3 6', 0.9),
    k.ink(k.union(k.ellipse(8.7, 12.6, 0.95, 1.2), k.ellipse(15.3, 12.6, 0.95, 1.2)), 0),
    k.fill(k.union(k.disc(9, 12.2, 0.35), k.disc(15.6, 12.2, 0.35)), 'shine'),
    k.ink('M9.8 15.8 C11 17.3 13 17.3 14.2 15.8', 1),
    k.bow(17.4, 5.2, 0.62, 24),
  ]
}
export default function render() {
  return paint(parts().flat(Infinity).filter(Boolean))
}
