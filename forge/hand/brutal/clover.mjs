// forge/hand/brutal/clover.mjs — a lucky four-leaf clover with veins and a curved stem
import { art, P, T, F } from '../../styles/_brutal-hand-5.mjs'

const LEAF = 'M12 10.6 C8.8 8.6 7.2 6.8 7.2 4.6 C7.2 1.9 10.6 1.3 12 3.4 C13.4 1.3 16.8 1.9 16.8 4.6 C16.8 6.8 15.2 8.6 12 10.6 Z'
const VEIN = 'M12 8.3 V5.9'

export default () => art(1.4, [
  T('D', 'M12 10.6 C12.6 15 13.6 18 16.6 20.2', 2.9),
  ...[45, 135, 225, 315].flatMap(a => [P('G', LEAF, { r: [a, 12, 10.6] }), F('A', [[VEIN, 1]], { r: [a, 12, 10.6] })]),
], 'GDA')
