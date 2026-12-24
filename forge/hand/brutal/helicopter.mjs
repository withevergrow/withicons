// forge/hand/brutal/helicopter.mjs: red helicopter in profile: bubble window, tail boom, rotors and skids
import { draw, s, t, i, l, r } from '../../styles/_brutal-hand-4.mjs'

export default () => draw([
  t('M9.8 6.4V4', 'K', 3), t('M2.8 3.2H17.2', 'K', 3.1), l('M7.6 16.6V20M12.6 16.6V20', 1.6, { inner: 0 }), t('M3.8 20.6H16.4', 'K', 2.9),
  s('M12 8H20.4V11.4L14 13.4Z', 'R'), s(r(19, 5.6, 2.8, 7.4, 1.4), 'Y', { w: 1.3 }),
  s('M2.6 12.6C2.6 8.8 5.6 6.4 9.4 6.4H12C14.8 6.4 16.4 9 16.4 11.8C16.4 15.2 14 17.4 10.4 17.4H7.4C4.6 17.4 2.6 15.4 2.6 12.6Z', 'R'),
  i('M2.6 12.6C2.6 9.4 4.8 7.2 8.2 6.6V11.4A1.2 1.2 0 0 1 7 12.6Z', 'T', 1.3), i(r(10.4, 9, 3.4, 3.6, 0.8), 'T', 1.15),
], { w: 1.35, c: 'RTKY' })
