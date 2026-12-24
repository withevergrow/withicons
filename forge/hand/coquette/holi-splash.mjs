// forge/hand/coquette/holi-splash.mjs — three clouds of colour splashing into each other, ribbon red, gold and blush, with drops flying off
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

const rad = a => a * Math.PI / 180
const splat = (cx, cy, r, arms) => k.inset(k.grow(k.union(k.disc(cx, cy, r), arms.map(([a, l, b]) => { const x = cx + l * Math.cos(rad(a)), y = cy + l * Math.sin(rad(a)); return [k.seg(cx, cy, x, y, b * 1.5), k.disc(x, y, b)] })), 1.2), 1.2)

export default function render() {
  return paint([
    k.gold(splat(15.2, 9.6, 3.7, [[-78, 5.6, 1.5], [-28, 5.7, 1.6], [22, 5.4, 1.4]]), { plate: 'K' }),
    k.satin(splat(8.6, 9.4, 3.8, [[-88, 6, 1.6], [-138, 5.4, 1.5], [172, 5.6, 1.6]]), { plate: 'S' }),
    k.body(splat(12, 14.4, 4.4, [[28, 6.8, 1.6], [78, 6.3, 1.6], [122, 6, 1.4], [160, 7.4, 1.6]])),
    k.satin(k.union(k.disc(20.8, 19.8, 1.4), k.disc(12.2, 3, 1.2)), { plate: 'A' }),
    k.gold(k.disc(3.4, 20.8, 1.3)),
    k.rose(k.disc(20.8, 3.2, 1.4)),
  ].flat(Infinity).filter(Boolean))
}
