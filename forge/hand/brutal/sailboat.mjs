// forge/hand/brutal/sailboat.mjs: white and orange sails over a red hull on blue swell
import { draw, s, t, A } from '../../styles/_brutal-hand-4.mjs'

export default () => draw([
  t('M11.6 3V14.6', 'N', 2.9), s('M13 3.4C17.2 6.2 19.4 9 20 12.6H13Z', 'W'), s('M10.2 5.6V12.6H4.4C5 9.8 7 7.2 10.2 5.6Z', 'O'),
  A(t('M2.9 19.8C4.3 18.4 5.8 18.4 7.2 19.8C8.8 21.3 10.4 21.3 12 19.8C13.6 18.3 15.2 18.3 16.8 19.8C18.4 21.3 19.8 21.3 21.2 19.8', 'B', 3.3)), s('M2.6 14.4H21.4C20.6 16.8 19.2 18.4 17.2 18.4H6.8C4.8 18.4 3.4 16.8 2.6 14.4Z', 'R'),
], { c: 'RWOB' })
