// forge/hand/brutal/database-backup.mjs: two-tier data drum with a restore arrow badge
import { draw, s, l, e, reset } from '../../styles/_brutal-hand-4.mjs'

export default () => draw([
  s('M3.6 5.6V17.6C3.6 19.4 7 20.8 11.2 20.8C15.4 20.8 18.8 19.4 18.8 17.6V5.6Z', 'T'), l('M3.6 11.6C3.6 13.4 7 14.8 11.2 14.8C15.4 14.8 18.8 13.4 18.8 11.6', 1.45), s(e(11.2, 5.6, 7.6, 3), 'B'),
], { c: 'TBG', s: reset(17.2, 17, 'G') })
