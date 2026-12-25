// forge/hand/coquette/mouse-pointer-click.mjs: a whole blush pointer with gold click rays fanning off its tip
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

const parts = () => {
  return [
    k.gold(k.union(k.seg(5.6, 9.4, 2.6, 9.4, 1.9), k.seg(6.4, 6.4, 4.2, 4.2, 1.9), k.seg(9.4, 5.6, 9.4, 2.6, 1.9), k.seg(13, 6.3, 14.2, 4.2, 1.9), k.seg(6.3, 13, 4.2, 14.2, 1.9)), { plate: 'S' }),
    k.body(k.poly([[8.6, 8.6], [21.4, 13], [17.2, 15.2], [21.4, 19.4], [19.4, 21.4], [15.2, 17.2], [13, 21.4]], 0.8)),
  ]
}
export default function render() {
  return paint(parts().flat(Infinity).filter(Boolean))
}
