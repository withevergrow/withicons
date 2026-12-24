// forge/hand/brutal/replace.mjs: the old grey tile swapped for a new blue one by an arrow
import { draw, s, t, A, r } from '../../styles/_brutal-hand-4.mjs'

export default () => draw([
  s(r(2.6, 12.8, 7.8, 7.8, 1.8), 'K'), s(r(13.6, 12.8, 7.8, 7.8, 1.8), 'B'),
  A(t('M6.4 9V8.4A4.4 4.4 0 0 1 10.8 4H13.2A4.4 4.4 0 0 1 17.6 8.4V9.2M14.4 6.6L17.6 9.6L20.8 6.6', 'O', 3.7)),
], { c: 'BOK' })
