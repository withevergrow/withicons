// forge/hand/brutal/sparkles.mjs — one big gold four-point star with a pink and a blue one
import { P, draw, spark } from '../../styles/_brutal-hand-2.mjs'
export default function render() {
  return draw([P('Y', spark(9.6, 13, 8, 0.33), { w: 1.5 }), P('P', spark(18.4, 5.6, 3.9, 0.36), { w: 1.2, cls: 'wm-a' }), P('B', spark(19, 18.6, 3.2, 0.36), { w: 1.2, cls: 'wm-a' })])
}
