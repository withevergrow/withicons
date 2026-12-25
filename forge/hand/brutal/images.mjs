// forge/hand/brutal/images.mjs — two photos stacked: a landscape with sun and hills over a pink print
import { P, draw, box, ell } from '../../styles/_brutal-hand-2.mjs'
export default function render() {
  return draw([
    P('P', box(6.4, 2.8, 15.4, 13, 2)),
    P('T', box(2.2, 6.8, 16, 14, 2.2), { w: 1.5, in: [
      P('Y', ell(7, 11, 1.85), { w: 1, inner: true, cls: 'wm-a' }),
      P('B', 'M8 20.8L13 13.6Q13.7 12.6 14.4 13.6L18.2 18.6A2.2 2.2 0 0 1 16 20.8Z', { w: 1.2, inner: true }),
      P('G', 'M2.2 18.6L5.6 15.6Q6.5 14.8 7.4 15.6L12.4 20.8H4.4A2.2 2.2 0 0 1 2.2 18.6Z', { w: 1.2, inner: true })] }),
  ], { order: 'TGPY' })
}
