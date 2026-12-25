// forge/hand/brutal/picture-in-picture.mjs — a blue screen with a small pink window docked in its corner
import { P, I, draw, box } from '../../styles/_brutal-hand-2.mjs'
export default function render() {
  return draw([
    P('T', box(2.2, 4, 19.6, 16, 2.4), { w: 1.55 }),
    P('P', box(11.4, 11.2, 7.8, 6.2, 1.1), { w: 1.3, inner: true, cls: 'wm-a' }),
    I('M5.6 7.6L9.4 11.4M9.6 8.2V11.6H6.2', { w: 1.3 }),
  ], { order: 'TP' })
}
