// forge/hand/brutal/avatar-person-wheelchair.mjs: person seated in a wheelchair, hand on the big wheel, seen from the side
import { draw, s, t, i, b, c } from '../../styles/_brutal-hand-4.mjs'

export default () => draw([
  t('M4 8.8H6.6V15.4', 'K', 2.9), 
  t('M10.2 14.2H15.8L17 19.4H19.4', 'V', 4.2), s('M7 10.8C7 8.8 8.4 8 10.2 8C12.4 8 13.6 9.2 13.6 11V15.4H7Z', 'B'),
  s(c(10.6, 4.8, 2.9), 'F'), b(c(10.5, 5.5, 0.5) + c(12.2, 5.5, 0.5)), s('M7.7 5.4C7.2 2.8 9 1.5 11 1.6C12.6 1.7 13.5 2.6 13.5 3.8C11.8 4.2 10 3.6 9.2 4C8.6 4.3 8.6 5.4 7.7 5.4Z', 'N', { w: 1.1 }),
  s(c(8.6, 17, 4.5), 'K', { w: 1.35 }), i(c(8.6, 17, 2.5), 'W', 1.05), b(c(8.6, 17, 0.75)),
  t('M10.2 11L11.2 13.8L13.6 13.4', 'F', 2.8, { w: 0.9 }), 
], { w: 1.3, c: 'FBVNK' })
