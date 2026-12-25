// forge/hand/brutal/trophy.mjs — a gold cup with clean loop handles, a star and a wooden plinth
import { P, T, draw, box, star } from '../../styles/_brutal-hand-2.mjs'
export default function render() {
  return draw([
    T('Y', 'M7 5.6H4.6A1.6 1.6 0 0 0 3 7.2C3 10 5 11.8 7.8 12M17 5.6H19.4A1.6 1.6 0 0 1 21 7.2C21 10 19 11.8 16.2 12', { t: 3 }),
    P('Y', 'M10.4 13H13.6V18H10.4Z', { w: 1.3 }),
    P('Y', 'M6 2.8H18V8.6A6 6 0 0 1 6 8.6Z', { w: 1.5 }), P('O', star(12, 7.9, 3, 0.5, 5, 0.35), { w: 1, inner: true }),
    P('N', box(6.4, 17, 11.2, 4.4, 1), { w: 1.4 }), P('Y', box(9.8, 18.4, 4.4, 1.6, 0.3), { w: 0.8, inner: true }),
  ], { order: 'YNO' })
}
