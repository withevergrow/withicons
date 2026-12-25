// forge/hand/brutal/glass-water.mjs — a clear tumbler with water, two ice cubes and a glint
import { art, pg, P, F } from '../../styles/_brutal-hand-5.mjs'

export default () => art(1.5, [
  P('W', pg('4.2,2.8 19.8,2.8 18,21.2 6,21.2', 1)),
  P('T', 'M2 9.4 C5 7.6 8 7.8 12 9.2 C16 10.6 19 10.2 22 8.8 V24 H2 Z', { in: 1 }),
  P('L', pg('9,12 12.6,11.2 13.4,14.8 9.8,15.6', 0.7), { w: 1.1 }),
  F('W', [['M17.1 12.5 L16.4 17.8', 1]], { free: 1 }),
], 'TWB')
