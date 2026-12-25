// forge/hand/brutal/avatar-woman-braids.mjs — a woman with a centre parting and two beaded braids over a yellow top.
import { P, C, E, join, draw } from '../../styles/_brutal-hand-3.mjs'

const plait = x => [18.2, 15.4, 12.4].map(y => ({ s: E(x, y, 2.1, 2), c: 'M' }))
export default () => draw('SMYP', [
  { s: P('M12 2C17.2 2 20 5.4 19.8 10V13H4.2V10C4 5.4 6.8 2 12 2Z'), c: 'M' },
  { s: P('M3 22C3 18.8 6.2 17.2 12 17.2C17.8 17.2 21 18.8 21 22Z'), c: 'Y' },
  { s: P('M12 4.4C15.8 4.4 17.6 7.4 17.4 11C17.2 15 15 18 12 18C9 18 6.8 15 6.6 11C6.4 7.4 8.2 4.4 12 4.4Z'), c: 'S' },
  { s: P('M12 3.4C12 7 9.4 9.6 5.6 10.2L4 4H20L18.4 10.2C14.6 9.6 12 7 12 3.4Z'), c: 'M', in: true, o: 1 },
  ...plait(4.6), ...plait(19.4), { s: join(C(4.6, 20.4, 1.2), C(19.4, 20.4, 1.2)), c: 'P' },
  { s: join(E(9.7, 11.8, 0.85, 1.05), E(14.3, 11.8, 0.85, 1.05)), c: 'ink', bare: true }, { s: join(C(9.95, 11.4, 0.3), C(14.55, 11.4, 0.3)), c: 'W', bare: true },
  { i: P('M9.9 14.3C11 15.5 13 15.5 14.1 14.3'), w: 0.95 },
], { w: 1.15, hex: { S: '#8A5532' }, roles: { S: 'c1', M: 'c2', Y: 'c4' } })
