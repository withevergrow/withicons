// forge/hand/brutal/avocado.mjs — half an avocado: dark skin, pale flesh, glossy stone
import { art, ci, P, F } from '../../styles/_brutal-hand-5.mjs'

export default () => art(1.5, [
  P('D', 'M12 2.4 C15.4 2.4 16.4 5.6 17 8.4 C17.6 10.8 19.8 12 19.8 15 C19.8 19 16.4 21.6 12 21.6 C7.6 21.6 4.2 19 4.2 15 C4.2 12 6.4 10.8 7 8.4 C7.6 5.6 8.6 2.4 12 2.4 Z'),
  F('A', 'M12 4.8 C13.9 4.8 14.5 7 15 9.1 C15.6 11.5 17.7 12.8 17.7 15.1 C17.7 17.8 15.2 19.6 12 19.6 C8.8 19.6 6.3 17.8 6.3 15.1 C6.3 12.8 8.4 11.5 9 9.1 C9.5 7 10.1 4.8 12 4.8 Z'),
  P('N', ci(12, 14.8, 3.1), { w: 1.3 }),
  F('W', ci(11, 13.8, 0.6)),
], 'DANW')
