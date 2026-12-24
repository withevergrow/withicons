// forge/hand/coquette/sleigh.mjs: Santa's sleigh: a curled satin body trimmed in cream fur, a gift aboard, gold runners
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

const parts = () => {
  return [
    k.body(k.rr(8.6, 5.4, 15.4, 14, 0.9)), k.satin(k.rect(11, 5.9, 13, 13), { plate: 'K', ow: 0.35 }), k.bow(12, 5.4, 0.6, 0, { plate: 'K' }),
    k.gold(k.union(k.tube('M7.6 15.6 V20', 1.6), k.tube('M15 15.6 V20', 1.6)), { ow: 0.4 }),
    k.gold(k.tube('M3 20.4 H18.2 C21.4 20.4 22.8 17.8 21 16', 1.9)),
    k.satin(k.path('M2.4 6 C4.6 4.6 7 5.6 7.2 8 C7.4 10 8.8 10.8 11.4 10.8 C14.8 10.8 16 9.8 17 7.6 C18 5.2 21.8 5 22 7.8 C22.2 10 20.2 9.4 20 11 C19.4 15.6 17.8 17.6 14.4 17.6 H7.8 C4 17.6 2.2 12.6 2.4 6 Z'), { plate: 'K' }),
    k.cream(k.tube('M3.6 6.4 C5.4 5.8 6 6.8 6.2 8.2 C6.6 11 8.6 11.9 11.4 11.9 C14.8 11.9 16.6 11 17.6 8.8', 1.9), { ow: 0.45 }),
    k.gold(k.heartShape(11.4, 14.8, 3.2), { ow: 0.4 }),
  ]
}
export default function render() {
  return paint(parts().flat(Infinity).filter(Boolean))
}
