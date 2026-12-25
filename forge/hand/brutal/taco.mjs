// forge/hand/brutal/taco.mjs — a folded shell bursting with lettuce, tomato and cheese
import { art, ci, dot, P, F } from '../../styles/_brutal-hand-5.mjs'

export default () => art(1.4, [
  P('Y', 'M4 17 C4 9.4 8.8 5 14 5 C19 5 21.8 9.6 21.8 15.4 Q21.8 17.4 19.8 17.4 Z'),
  P('G', [ci(4.6, 12.6, 2.2), ci(7, 9, 2.4), ci(10.6, 6.4, 2.4), ci(14.8, 5.8, 2.4), ci(18.4, 7.6, 2.3)]),
  P('R', [ci(8.4, 9.4, 1.6), ci(16.4, 7.4, 1.6)], { w: 1.15 }),
  P('O', 'M2.2 17.6 C2.2 11.8 6 8 11 8 C16 8 19.8 11.8 19.8 17.6 Q19.8 19.6 17.8 19.6 H4.2 Q2.2 19.6 2.2 17.6 Z'),
  F('N', [[dot(7, 15.4), 1.3], [dot(10.6, 12), 1.3], [dot(11.4, 16.6), 1.3], [dot(15.4, 14.6), 1.3]]),
], 'YGRON')
