// forge/hand/brutal/iron.mjs — a steam iron: handle, dial, steel soleplate, puffs
import { art, ci, P, T } from '../../styles/_brutal-hand-5.mjs'

export default () => art(1.45, [
  P('B', [['M8.8 9 V7.6 Q8.8 5.4 11 5.4 H19.4 V9', 2.9]]),
  P('P', 'M2.8 16.8 C3.6 11.6 7.4 9 12.4 9 H20.8 V16.8 Z'),
  P('Y', ci(13.4, 13, 1.7), { w: 1.2 }),
  P('K', 'M2.6 16.2 H21.4 V18.6 Q21.4 19.8 20.2 19.8 H3 Q1.8 19.8 2 18.4 Z'),
  T('T', 'M4.4 8.4 C2.9 6.8 5.9 5.4 4.4 3.4', 2.2, { w: 1.1 }),
], 'PKYT')
