// forge/hand/coquette/dholak.mjs: a barrel dholak on its side: cream drumhead, gold zigzag lacing, rose hoops and a satin strap
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

const parts = () => {
  const b = k.path('M5.6 7.6 C9.6 5.4 14.6 5.4 18.8 7.6 C20.4 10.6 20.4 16.4 18.8 19.4 C14.6 21.6 9.6 21.6 5.6 19.4 Z')
  return [
    k.satin(k.tube('M5.8 8.4 C7.4 1.8 16.8 1.8 18.4 8.4', 1.8), { plate: 'K' }),
    k.body(b),
    k.gold(k.inter(k.inset(b, 0.6), k.tube('M6.6 19 L9.4 7 L12 20 L14.8 7 L17.4 19.4', 1.2)), { ow: 0.3 }),
    k.rose(k.tube('M18.6 7.9 C20.2 10.8 20.2 16.2 18.6 19.1', 2.2)),
    k.rose(k.ellipse(5.8, 13.5, 3.3, 6.5)), k.cream(k.ellipse(5.5, 13.5, 2.1, 5), { plate: 'A', ow: 0.45 }), k.satin(k.ellipse(5.4, 13.5, 0.9, 2.1), { plate: 'A', ow: 0.35 }),
  ]
}
export default function render() {
  return paint(parts().flat(Infinity).filter(Boolean))
}
