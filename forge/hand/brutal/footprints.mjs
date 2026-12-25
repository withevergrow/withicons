// forge/hand/brutal/footprints.mjs — two bare footprints, one step ahead of the other
import { art, ci, P } from '../../styles/_brutal-hand-5.mjs'


const foot = [
  'M0.4 -2.4 C2.8 -2.4 3.5 -0.6 3.2 1.4 C3 3 2 3.8 2.2 5.6 C2.4 7.6 1.4 9 -0.2 9 C-1.8 9 -2.6 7.8 -2.5 6 C-2.4 4 -3.6 2.8 -3.6 0.8 C-3.6 -1.4 -1.8 -2.4 0.4 -2.4 Z',
  ci(2.5, -5, 2), ci(-0.5, -5.2, 1.6), ci(-2.9, -4.2, 1.45), ci(-4.6, -2.3, 1.35),
]
export default () => art(1.15, [...foot.map(d => P('O', d, { mv: [6.6, 12.4], r: [-6, 6.6, 14] })), ...foot.map(d => P('O', d, { mx: 0, mv: [-17, 8.4], r: [6, 17, 8] }))], 'O')
