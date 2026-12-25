// forge/hand/brutal/circle-dot.mjs — a selected radio button: white face, solid blue dot
import { P, draw, ell } from '../../styles/_brutal-hand-2.mjs'
export default function render() {
  return draw([P('W', ell(12, 12, 9.5), { w: 1.55 }), P('B', ell(12, 12, 4.5), { w: 1.4, inner: true, cls: 'wm-a' })], { order: 'B' })
}
