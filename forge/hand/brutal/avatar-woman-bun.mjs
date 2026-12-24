// forge/hand/brutal/avatar-woman-bun.mjs — a woman with a high honey bun, swept fringe, warm face, gold earrings and a pink top.
import { P, C, E, join, draw } from '../../styles/_brutal-hand-3.mjs'

export default () => draw('SHPY', [
  { s: C(12, 3.8, 2.7), c: 'H' },
  { s: P('M12 5C16.8 5 19 8 18.8 12C18.8 15 17.4 17 15.4 17.4H8.6C6.6 17 5.2 15 5.2 12C5 8 7.2 5 12 5Z'), c: 'H' },
  { s: P('M3.4 22C3.4 18.8 6.4 17.2 12 17.2C17.6 17.2 20.6 18.8 20.6 22Z'), c: 'P' },
  { s: P('M12 6.6C15.6 6.6 17.4 9.2 17.2 12.2C17 15.8 14.8 18.2 12 18.2C9.2 18.2 7 15.8 6.8 12.2C6.6 9.2 8.4 6.6 12 6.6Z'), c: 'S' },
  { s: P('M0 0H24V11.6H17.6C15 11.4 13.2 10.2 12.4 8.8C11 10.6 9 11.6 6.6 11.6H0Z'), c: 'H', in: true, o: 1 },
  { s: join(E(9.8, 12.9, 0.85, 1.05), E(14.2, 12.9, 0.85, 1.05)), c: 'ink', bare: true }, { s: join(C(10.05, 12.5, 0.3), C(14.45, 12.5, 0.3)), c: 'W', bare: true },
  { i: P('M10 15.2C11 16.3 13 16.3 14 15.2'), w: 0.95 },
], { w: 1.2, roles: { S: 'c1', H: 'c2', P: 'c4' }, at: [0.98, 0, 0.4] })
