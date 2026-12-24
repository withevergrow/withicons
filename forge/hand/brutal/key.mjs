// forge/hand/brutal/key.mjs — an all-gold key: round bow with a hole, straight shaft, two teeth
import { P, draw, ell, poly } from '../../styles/_brutal-hand-2.mjs'
export default function render() {
  return draw([
    P('Y', poly([[10.4, 11.2], [19.6, 2], [22, 4.4], [20.2, 6.2], [21.4, 7.4], [18.8, 10], [17.6, 8.8], [16.4, 10], [17.4, 11], [15, 13.4], [13.6, 12.4], [12.8, 13.6]], 0.45), { cls: 'wm-a' }),
    P('Y', ell(7.8, 16.2, 5.9), { w: 1.5 }), P('W', ell(7, 17, 2), { w: 1.3, inner: true }),
  ])
}
