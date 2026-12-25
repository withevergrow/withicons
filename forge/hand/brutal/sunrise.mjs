// forge/hand/brutal/sunrise.mjs — a sun coming up over the sea under a green up arrow
import { P, T, I, draw, box, ell, poly, polar } from '../../styles/_brutal-hand-2.mjs'
const corona = poly(Array.from({ length: 13 }, (_, i) => polar(12, 17.6, i % 2 ? 8.2 : 6.1, 180 + i * 15)), 0.4)
export default function render() {
  return draw([
    P('O', corona, { w: 1.35, cls: 'wm-a' }), P('Y', ell(12, 17.6, 4.1), { w: 1.3, inner: true, cls: 'wm-a' }),
    P('B', box(2, 17.4, 20, 4.2, 1.5), { w: 1.5 }), I('M5.4 19.5H8.6M11.4 19.5H18.4', { w: 1.1 }),
    T('G', 'M12 7.4V2.6M9 5.4L12 2.6L15 5.4', { t: 2.8, p: 0.8, cls: 'wm-s' }),
  ], { order: 'YOBG' })
}
