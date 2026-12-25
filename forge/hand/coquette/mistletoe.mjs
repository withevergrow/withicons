// forge/hand/coquette/mistletoe.mjs — a hanging sprig: two pairs of long leaves on gold stems, three white berries, tied with a red bow
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'
import { rotP } from '../../styles/_coquette-family.mjs'

const leaf = (x, y, L, w, a) => k.path((([p0, p1, p2, p3, p4, p5]) => `M${p0} C${p1} ${p2} ${p3} C${p4} ${p5} ${p0} Z`)(rotP([[x, y], [x - w * 0.5, y + L * 0.3], [x - w, y + L * 0.95], [x, y + L], [x + w, y + L * 0.95], [x + w * 0.5, y + L * 0.3]], a, x, y).map(p => p.map(v => v.toFixed(2)).join(' '))))
const vein = (x, y, L, a) => k.seg(...rotP([[x, y + L * 0.36], [x, y + L * 0.74]], a, x, y).flat(), 0.7)

export default function render() {
  return paint([
    k.gold(k.tube('M12 4 V11', 1.5), { plate: 'K', ow: 0.45 }),
    k.rose(k.union(leaf(12, 6.6, 10, 5, 66), leaf(12, 6.6, 10, 5, -66)), { plate: 'K' }),
    k.body(k.union(leaf(11.6, 8.4, 13.6, 6, 27), leaf(12.4, 8.4, 13.6, 6, -27))),
    k.ink(k.union(vein(12, 6.6, 10, 66), vein(12, 6.6, 10, -66), vein(11.6, 8.4, 13.6, 27), vein(12.4, 8.4, 13.6, -27)), 0),
    k.pearl(9.9, 11, 1.9, { plate: 'S' }), k.pearl(14.1, 11, 1.9, { plate: 'S' }), k.pearl(12, 14.2, 1.9, { plate: 'S' }),
    k.bow(12, 4.6, 0.95, 0),
  ].flat(Infinity).filter(Boolean))
}
