// forge/hand/coquette/chart-pie.mjs — a satin pie of blush and cream with one ribbon-red slice drawn out of it
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

const C = [11, 13], pie = k.disc(C[0], C[1], 9)
const wedge = (cx, cy, r, a0, a1) => k.path(`M${cx} ${cy} L${k.circlePts(cx, cy, r, a0, a1).map(p => p.map(v => v.toFixed(3)).join(' ')).join(' L')} Z`)

export default function render() {
  return paint([
    k.body(k.cut(pie, k.rect(11, 0, 24, 13))),
    k.cream(k.inter(pie, wedge(11, 13, 12, 90, 180)), { ow: 0.6 }),
    k.satin(k.poly([[13, 11], ...k.circlePts(13, 11, 8.6, -90, 0)], 0.5), { plate: 'A' }),
  ].flat(Infinity).filter(Boolean))
}
