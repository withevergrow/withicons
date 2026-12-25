// forge/hand/brutal/music-off.mjs — a beamed pair of notes struck through
import { art, el, P, slash } from '../../styles/_brutal-hand-5.mjs'

export default () => art(1.4, [
  P('V', [['M8.8 16.6 V5.6 L18 3.8 V14.8', 2.5], 'M7.6 4.8 L19.2 2.6 V7 L7.6 9.2 Z']),
  P('P', el(7, 17.4, 3.1, 2.6), { r: [-12, 7, 17.4] }),
  P('P', el(16.2, 15.6, 3.1, 2.6), { r: [-12, 16.2, 15.6] }),
  slash(),
], 'VP')
