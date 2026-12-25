// forge/hand/brutal/panel-left.mjs — a window with its left panel in blue
import { P, C, I, draw, box } from '../../styles/_brutal-hand-2.mjs'

export default () => draw([P('T', box(2.6, 3.4, 18.8, 17.2, 2.4), { w: 1.55, in: [C('B', 'M9.2 3.4H5A2.4 2.4 0 0 0 2.6 5.8V18.2A2.4 2.4 0 0 0 5 20.6H9.2Z'), I('M9.2 3.4V20.6', { w: 1.4 })] })])
  .map(([tag, o]) => [tag, o.fill?.includes('#4D7CFE') ? { ...o, class: 'wm-a' } : o])
