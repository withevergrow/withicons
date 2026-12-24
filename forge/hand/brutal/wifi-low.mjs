// forge/hand/brutal/wifi-low.mjs: the full wifi fan with only its lowest arc lit
import { draw, s, t, c } from '../../styles/_brutal-hand-4.mjs'

export default () => draw([
  t('M3.1 8.9A13 13 0 0 1 20.9 8.9M5.6 12.4A9.2 9.2 0 0 1 18.4 12.4', 'K', 3.6), t('M8.6 15.8A4.8 4.8 0 0 1 15.4 15.8', 'B', 3.6), s(c(12, 19.4, 1.9), 'B'),
], { c: 'BK' })
