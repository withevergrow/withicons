// forge/hand/coquette/feather.mjs — a curved quill: blush vane split by nicks, rose tip, gold shaft; the old one looked like a leaf on a stick
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'
import { rotP } from '../../styles/_coquette-family.mjs'
import { parsePath } from '../../kernel/geom.mjs'

const R = pts => rotP(pts, 42).map(([x, y]) => [11.4 + (x - 12) * 0.92, 12.8 + (y - 12) * 0.92]), D = (d, r = 0.3) => k.poly(R(parsePath(d)[0].pts), r)
const vane = k.cut(D('M13.4 -3.4 C18.6 1.4 19 9.6 14 17.6 H10.8 C5.6 12 6.2 2.6 13.4 -3.4 Z'), D('M19.4 7.4 L13.6 11 L19.4 9.2 Z', 0), D('M18.4 12 L13.2 14.6 L17.6 13.8 Z', 0), D('M5 8.6 L10.8 12.4 L5 10.4 Z', 0))

export default function render() {
  return paint([
    k.body(vane),
    k.rose(k.inter(vane, D('M0 -6 H24 V2.4 C18 5.6 11 5.4 0 1.4 Z', 0)), { plate: 'K' }),
    k.ink(k.union(['M12.8 8.4 L16 5.8', 'M12.2 8.6 L8.8 6.2'].map(d => k.tube(R(parsePath(d)[0].pts), 0.65))), 0),
    k.gold(k.tube(R(parsePath('M13.2 1 C12.4 8 12 14 12.4 24')[0].pts), 1.5), { plate: 'K', ow: 0.36 }),
  ].flat(Infinity).filter(Boolean))
}
