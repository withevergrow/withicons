// forge/hand/coquette/zap-off.mjs: a true lightning bolt struck through by one ribbon-red band
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'
import { slash } from '../../styles/_coquette-family.mjs'

const parts = () => {
  return [k.body(k.poly([[8.6, 1.8], [17.4, 1.8], [14.6, 8.4], [20, 8.4], [8.4, 22.2], [10.6, 13], [5, 13]], 0.8)), slash(k, 3.2, 20.8, 2.4)]
}
export default function render() {
  return paint(parts().flat(Infinity).filter(Boolean))
}
