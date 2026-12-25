// forge/hand/coquette/red-envelope.mjs — the lucky packet in ribbon-red satin: a gold-edged round flap, a gold coin seal and a gold cloud border
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'
import { rotP } from '../../styles/_coquette-family.mjs'
import { parsePath } from '../../kernel/geom.mjs'

const R = p => rotP(p, 8, 12, 12), D = d => R(parsePath(d)[0].pts), BODY = k.poly(D('M6.6 2 H17.4 A1.8 1.8 0 0 1 19.2 3.8 V20.2 A1.8 1.8 0 0 1 17.4 22 H6.6 A1.8 1.8 0 0 1 4.8 20.2 V3.8 A1.8 1.8 0 0 1 6.6 2 Z'), 0)

export default function render() {
  return paint([
    k.satin(BODY, { plate: 'K' }),
    k.gold(k.inter(k.inset(BODY, 0.64), k.tube(D('M4.6 18.6 A1.8 1.8 0 0 1 8.2 18.6 A1.9 1.9 0 0 1 12 18.6 A1.9 1.9 0 0 1 15.8 18.6 A1.8 1.8 0 0 1 19.4 18.6'), 0.9)), { plate: 'K', ow: 0 }),
    k.gold(k.inter(BODY, k.poly(D('M3 0 H21 V5.6 C18 9.6 15 10.8 12 10.8 C9 10.8 6 9.6 3 5.6 Z'), 0)), { plate: 'K' }),
    k.satin(k.inter(BODY, k.poly(D('M3 0 H21 V4.4 C18 8.4 15 9.6 12 9.6 C9 9.6 6 8.4 3 4.4 Z'), 0)), { plate: 'K' }),
    k.gold(k.disc(...R([[12, 10.4]])[0], 3), { plate: 'S' }),
    k.heart(...R([[12, 10.5]])[0], 3.4, 8, { plate: 'S' }),
  ].flat(Infinity).filter(Boolean))
}
