// forge/hand/brutal/panel-bottom.mjs — a window with its bottom panel in blue
import { P, C, I, draw, box } from '../../styles/_brutal-hand-2.mjs'
export default function render() {
  return draw([P('T', box(2.6, 3.4, 18.8, 17.2, 2.4), { w: 1.55, in: [C('B', 'M2.6 14.2H21.4V18.2A2.4 2.4 0 0 1 19 20.6H5A2.4 2.4 0 0 1 2.6 18.2Z'), I('M2.6 14.2H21.4', { w: 1.4 })] })])
}
