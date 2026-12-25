// forge/hand/brutal/citrus.mjs — half an orange: rind, pith, juicy segments, and a leaf
import { art, ci, pg, P, F } from '../../styles/_brutal-hand-5.mjs'

export default () => art(1.5, [
  P('G', 'M14.6 4.6 C15.4 1.8 18.4 1 21.6 2 C21.4 5 18.6 7 14.6 4.6 Z'),
  P('O', ci(11.6, 12.8, 8.9)),
  F('C', ci(11.6, 12.8, 7.2)),
  ...[0, 1, 2, 3, 4, 5, 6, 7].map(i => F('Y', pg('11.6,11.5 9.5,6.7 11.6,6.1 13.7,6.7', 0.8), { r: [i * 45 + 22.5, 11.6, 12.8] })),
], 'OCGY')
