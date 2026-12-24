// forge/hand/brutal/coffee.mjs — a steaming mug of coffee on a saucer
import { P, T, C, draw, box } from '../../styles/_brutal-hand-2.mjs'
export default function render() {
  return draw([
    T('T', 'M8.4 6.4C7.2 5.2 9.4 4.2 8.4 2.6M12.8 6.4C11.6 5.2 13.8 4.2 12.8 2.6', { t: 2.4, p: 0.8, cls: 'wm-a' }),
    T('O', 'M16 11H17.6A2.9 2.9 0 0 1 17.6 16.8H15.4', { t: 3.4 }),
    P('O', 'M3.6 8.8H17V15A4.4 4.4 0 0 1 12.6 19.4H8A4.4 4.4 0 0 1 3.6 15Z', { w: 1.5, in: [C('W', 'M5.6 11.8H7.2V14.4A.8 .8 0 0 1 5.6 14.4Z')] }),
    P('W', box(2.2, 18.8, 17.4, 2.7, 1.3), { w: 1.3 }),
  ], { order: 'OWT' })
}
