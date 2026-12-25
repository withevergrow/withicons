// forge/hand/brutal/text-cursor-input.mjs — a text field with typed text and a tall I-beam cursor
import { P, T, C, I, draw, box } from '../../styles/_brutal-hand-2.mjs'
export default function render() {
  return draw([
    P('W', box(2, 6.8, 20, 10.4, 2), { w: 1.55, in: [C('T', 'M15 6.8H20A2 2 0 0 1 22 8.8V15.2A2 2 0 0 1 20 17.2H15Z')] }),
    I('M5.4 12H9.2', { w: 1.6 }),
    T('P', 'M12.4 3.2C14 3.2 15 3.6 15 4.8V19.2C15 20.4 14 20.8 12.4 20.8M17.6 3.2C16 3.2 15 3.6 15 4.8M17.6 20.8C16 20.8 15 20.4 15 19.2', { t: 2.9, cls: 'wm-a' }),
  ], { order: 'WTP' })
}
