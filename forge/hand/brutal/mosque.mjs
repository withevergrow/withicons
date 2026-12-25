// forge/hand/brutal/mosque.mjs: onion dome with a crescent, arched door and a slim minaret
import { draw, s, i, r } from '../../styles/_brutal-hand-4.mjs'

export default () => draw([
  s('M4.4 13.4C2.6 10.4 7 9.8 9.6 6.6C12.2 9.8 16.6 10.4 14.8 13.4Z', 'G'), s(r(2.8, 13.2, 13.4, 7.8, 0.6), 'C'),
  i('M7.4 21V18C7.4 16.6 8.4 15.8 9.6 14.9C10.8 15.8 11.8 16.6 11.8 18V21Z', 'B', 1.25),
  s(r(17.6, 10, 3.6, 11, 0.4), 'C'), s('M17 9.6L19.4 4.6L21.8 9.6Z', 'G'), i(r(16.9, 12.4, 5, 2, 0.6), 'Y', 1.25),
], { w: 1.35, c: 'CGYB', s: [s('M10.6 1.7A2.3 2.3 0 1 0 11.6 5.1A2.1 2.1 0 0 1 10.6 1.7Z', 'Y', { w: 1.1 })] })
