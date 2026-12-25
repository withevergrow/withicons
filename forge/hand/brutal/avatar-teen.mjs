// forge/hand/brutal/avatar-teen.mjs — a teen in a violet hoodie: hood up, dark curls, clear face and drawstrings.
import { P, C, E, join, draw } from '../../styles/_brutal-hand-3.mjs'

export default () => draw('SMVW', [
  { s: P('M2.6 22C2.6 18.4 6 16.6 12 16.6C18 16.6 21.4 18.4 21.4 22Z'), c: 'V' },
  { s: P('M12 1.8C17.6 1.8 20.6 6 20.4 11.2C20.2 15.6 17 19.2 12 19.2C7 19.2 3.8 15.6 3.6 11.2C3.4 6 6.4 1.8 12 1.8Z'), c: 'V' },
  { s: E(12, 11.4, 5.8, 6.2), c: 'S' },
  { s: P('M0 0H24V10.6H18C16.8 10.2 16 9.4 15.4 8.4C14.6 9.6 13 9.8 12 8.8C11 10 9.4 9.8 8.6 8.8C8 9.8 7.2 10.4 6 10.6H0Z'), c: 'M', in: true, o: 1 },
  { s: join(E(9.7, 12.2, 0.85, 1.05), E(14.3, 12.2, 0.85, 1.05)), c: 'ink', bare: true }, { s: join(C(9.95, 11.8, 0.3), C(14.55, 11.8, 0.3)), c: 'W', bare: true },
  { i: P('M9.9 14.5C11 15.7 13 15.7 14.1 14.5'), w: 0.95 },
  { t: P('M9.4 19.2V21.2M14.6 19.2V21.2'), w: 1, c: 'W', bare: true },
], { w: 1.25, hex: { S: '#A9693F' }, roles: { S: 'c1', M: 'c2', V: 'c4' } })
