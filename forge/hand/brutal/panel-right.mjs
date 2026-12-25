// forge/hand/brutal/panel-right.mjs — a window with its right panel in blue
import { P, C, I, draw, box } from '../../styles/_brutal-hand-2.mjs'
export default function render() {
  return draw([P('T', box(2.6, 3.4, 18.8, 17.2, 2.4), { w: 1.55, in: [C('B', 'M14.8 3.4H19A2.4 2.4 0 0 1 21.4 5.8V18.2A2.4 2.4 0 0 1 19 20.6H14.8Z'), I('M14.8 3.4V20.6', { w: 1.4 })] })])
}
