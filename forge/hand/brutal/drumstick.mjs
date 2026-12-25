// forge/hand/brutal/drumstick.mjs — a roast chicken leg on a clean two-knobbed bone
import { art, dot, P, F } from '../../styles/_brutal-hand-5.mjs'

export default () => art(1.5, [
  P('W', [['M11 13 L5.4 18.6', 2.9], [dot(3.9, 17.9), 3.4], [dot(6.1, 20.1), 3.4]]),
  P('N', 'M8.9 15.2 C7.2 11.4 9.4 4.6 14.4 3 C19 1.6 22.4 5 21 9.6 C19.4 14.6 12.7 16.9 8.9 15.2 Z'),
  F('C', [['M12.6 7.6 C13.4 6.2 14.6 5.4 16.1 5.2', 1.2]]),
], 'NWC')
