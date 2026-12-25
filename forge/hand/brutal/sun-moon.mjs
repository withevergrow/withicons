// forge/hand/brutal/sun-moon.mjs — a gold sun with a violet crescent moon in front
import { P, draw, ell, star } from '../../styles/_brutal-hand-2.mjs'
export default function render() {
  return draw([
    P('O', star(9.6, 9.6, 8, 0.76, 10, 0.5), { w: 1.4 }), P('Y', ell(9.6, 9.6, 4.5), { w: 1.3 }),
    P('V', 'M17 10.4C16.3 13.4 18.4 16 21.8 15.8C21 19.2 18.4 21.6 15.2 21.3C12 21 9.8 18.4 10.2 15.4C10.6 12.2 13.6 9.8 17 10.4Z', { w: 1.45, cls: 'wm-a' }),
  ], { order: 'YVO' })
}
