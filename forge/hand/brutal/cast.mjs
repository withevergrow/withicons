// forge/hand/brutal/cast.mjs — a screen with three wireless waves rising from its corner
import { P, draw, box } from '../../styles/_brutal-hand-2.mjs'
export default function render() {
  return draw([
    P('T', box(2.2, 3.8, 19.6, 16, 2.4), { w: 1.55 }),
    P('W', 'M2.2 9.4A10.4 10.4 0 0 1 12.6 19.8H3.4A1.2 1.2 0 0 1 2.2 18.6Z', { w: 1.3, inner: true }),
    P('P', 'M2.2 12.4A7.4 7.4 0 0 1 9.6 19.8H3.4A1.2 1.2 0 0 1 2.2 18.6Z', { w: 1.3, inner: true, cls: 'wm-a' }),
    P('Y', 'M2.2 15.6A4.2 4.2 0 0 1 6.4 19.8H3.4A1.2 1.2 0 0 1 2.2 18.6Z', { w: 1.3, inner: true, cls: 'wm-a' }),
  ])
}
