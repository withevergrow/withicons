// forge/hand/brutal/haunted-house.mjs — a crooked violet mansion: leaning tower, sagging roofs, glowing windows and a crescent moon.
import { P, draw } from '../../styles/_brutal-hand-3.mjs'

export default () => draw('VYOM', [
  { s: P('M9.6 11H19.6L19 21.6H9Z'), c: 'V' },
  { s: P('M2.9 10H10.4L10.9 21.6H3.4Z'), c: 'V' },
  { s: P('M8.4 12.4L11.4 7.2H18.2L21.8 12.4Z'), c: 'M' },
  { s: P('M1.8 10.8Q5 8 5.9 1.9Q8.6 7.4 12 10.4Z'), c: 'M' },
  { s: P('M5.4 16.8V14.6A1.5 1.5 0 0 1 8.4 14.6V16.8Z'), c: 'Y', o: 1 },
  { s: P('M12.6 21.6V17.4A2.1 2.1 0 0 1 16.8 17.4V21.6Z'), c: 'O' },
  { s: P('M20.8 6.4A3.3 3.3 0 1 1 18 1.7A2.7 2.7 0 0 0 20.8 6.4Z'), c: 'Y', g: 's', o: 1.05 },
], { w: 1.25, hex: { M: '#6A5A8C' } })
