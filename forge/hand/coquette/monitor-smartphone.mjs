// forge/hand/coquette/monitor-smartphone.mjs: a whole monitor with a phone standing in front of it: cream screens, gold stand
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

const parts = () => {
  return [
    k.gold(k.rr(8, 14, 11.4, 19, 0.4), { plate: 'K' }), k.rose(k.pill(5, 17.8, 14.4, 20.4), { plate: 'K' }),
    k.body(k.rr(1.6, 3.2, 19.4, 15.8, 2.2)), k.cream(k.rr(3.6, 5.2, 17.4, 13.8, 0.9), { ow: 0.5 }),
    k.heart(8.8, 9.6, 4.2, 0, { plate: 'K' }),
    k.rose(k.rr(13.6, 7.6, 22.2, 21.6, 2), { plate: 'S' }), k.cream(k.rr(15, 9.6, 20.8, 18.2, 0.7), { plate: 'S', ow: 0.45 }), k.pearl(17.9, 19.8, 0.75, { plate: 'S' }),
  ]
}
export default function render() {
  return paint(parts().flat(Infinity).filter(Boolean))
}
