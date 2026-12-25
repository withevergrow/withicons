// forge/hand/brutal/wine.mjs — a glass of red wine: clear bowl, ruby fill, blue-glass stem and foot
import { P, C, I, draw, box } from '../../styles/_brutal-hand-2.mjs'
export default function render() {
  return draw([
    P('T', box(10.7, 13, 2.6, 7, 0), { w: 1.3 }), P('T', box(6.4, 18.8, 11.2, 2.6, 1.3), { w: 1.4 }),
    P('W', 'M6.8 2.4H17.2C18.2 5.6 18.4 7.4 18.2 9C17.8 12.6 15.4 14.8 12 14.8C8.6 14.8 6.2 12.6 5.8 9C5.6 7.4 5.8 5.6 6.8 2.4Z', { w: 1.5, in: [C('R', 'M5.6 7H18.4C18.4 12 15.8 15 12 15C8.2 15 5.6 12 5.6 7Z', { cls: 'wm-a' }), I('M5.6 7H18.4', { w: 1.2 }), C('W', 'M8 9H9.4C9.5 10.4 10 11.2 10.6 11.8L9.6 12.6C8.6 11.7 8.1 10.4 8 9Z')] }),
  ], { order: 'RT' })
}
