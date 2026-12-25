// forge/hand/coquette/hard-hat.mjs: a hard hat from the front: ribbed blush shell, rose crest, gold sweatband line and brim
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

const parts = () => {
  const dome = k.path('M3.8 17 V14.4 A8.2 8.8 0 0 1 20.2 14.4 V17 Z')
  return [
    k.body(dome, { detail: k.union(k.tube('M7 14.6 C7 11.4 7.6 9 8.8 7.6', 0.8), k.tube('M17 14.6 C17 11.4 16.4 9 15.2 7.6', 0.8)) }),
    k.rose(k.rr(10, 3.4, 14, 16.4, 1.8)),
    k.rose(k.rr(1.6, 15.4, 22.4, 19.6, 2), { plate: 'K' }),
  ]
}
export default function render() {
  return paint(parts().flat(Infinity).filter(Boolean))
}
