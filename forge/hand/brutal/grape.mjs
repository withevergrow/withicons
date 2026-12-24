// forge/hand/brutal/grape.mjs — a bunch of grapes with a glint on each, stem and leaf
import { art, ci, P, T, F } from '../../styles/_brutal-hand-5.mjs'

export default () => art(1.25, [
  T('N', 'M12 7.4 V3', 2.3),
  P('G', 'M12.6 6 C13 2.8 16.4 1.4 20.2 2.4 C19.8 5.8 16.6 7.6 12.6 6 Z'),
  ...[[6, 9.3], [10, 8.9], [14, 8.9], [18, 9.3], [8, 12.7], [12, 12.6], [16, 12.7], [10, 16.3], [14, 16.3], [12, 19.8]].flatMap(([x, y]) => [P('V', ci(x, y, 2.35)), F('W', ci(x - 0.65, y - 0.65, 0.5))]),
], 'VNG')
