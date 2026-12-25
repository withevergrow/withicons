// forge/hand/brutal/app-window.mjs — an app window: blue title bar with three coloured buttons
import { P, C, I, draw, box, ell } from '../../styles/_brutal-hand-2.mjs'
export default function render() {
  return draw([P('W', box(2, 3.8, 20, 16.4, 2.4), { w: 1.55, in: [C('B', 'M2 9.2V6.2A2.4 2.4 0 0 1 4.4 3.8H19.6A2.4 2.4 0 0 1 22 6.2V9.2Z'), I('M2 9.2H22', { w: 1.4 })] }), C('R', ell(5.2, 6.7, 1), { cls: 'wm-a' }), C('Y', ell(8.4, 6.7, 1), { cls: 'wm-a' }), C('G', ell(11.6, 6.7, 1), { cls: 'wm-a' })], { order: 'WBRYG' })
}
