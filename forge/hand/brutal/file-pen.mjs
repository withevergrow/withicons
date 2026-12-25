// forge/hand/brutal/file-pen.mjs: a page of writing with a chunky pencil across its corner
import { draw, s, i, l, rot, FILE, FOLD } from '../../styles/_brutal-hand-4.mjs'

export default () => draw([s(FILE, 'W'), s(FOLD, 'Y'), l('M7.9 11.4H14.6M7.9 14.6H11.4', 1.2)],
  { c: 'WYOC', s: [s(rot(12, 21.4, -45, 0, 0, 3.6, -2.1, 12.4, -2.1, 12.4, 2.1, 3.6, 2.1), 'O'), i(rot(12, 21.4, -45, 0, 0, 3.6, -2.1, 3.6, 2.1), 'C', 1.2), i(rot(12, 21.4, -45, 10, -2.1, 12.4, -2.1, 12.4, 2.1, 10, 2.1), 'P', 1.2)] })
