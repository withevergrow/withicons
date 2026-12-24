// forge/hand/brutal/sun.mjs — a round gold sun in a pointed orange corona
import { P, draw, ell, star } from '../../styles/_brutal-hand-2.mjs'
export default function render() {
  return draw([P('O', star(12, 12, 10.2, 0.72, 10, 0.5), { w: 1.5, cls: 'wm-a' }), P('Y', ell(12, 12, 5.1), { w: 1.4 })], { order: 'YO' })
}
