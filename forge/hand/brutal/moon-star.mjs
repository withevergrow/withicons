// forge/hand/brutal/moon-star.mjs: violet crescent holding a yellow star
import { draw, s, star } from '../../styles/_brutal-hand-4.mjs'

export default () => draw([s('M12.4 2.8C10.4 5.2 9.8 8.4 11 11.4C12.6 15.4 16.8 17.4 20.8 16.4C19.2 19.6 16 21.6 12.2 21.6C6.8 21.6 2.6 17.4 2.6 12.2C2.6 7.2 6.4 3 12.4 2.8Z', 'V')],
  { s: [s(star(17, 7.4, 4.9, 0.5), 'Y', { w: 1.35 })] })
