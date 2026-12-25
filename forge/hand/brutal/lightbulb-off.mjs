// forge/hand/brutal/lightbulb-off.mjs — a whole bulb with its filament and steel cap, struck out by one red bar.
import { P, R, draw } from '../../styles/_brutal-hand-3.mjs'

export default () => draw('YKR', [
  { s: R(8.4, 14.8, 7.2, 6.8, 1.6), c: 'K' }, { i: P('M9 18.2H15'), w: 1.1 },
  { s: P('M12 1.8C16.6 1.8 19.6 5 19.6 9C19.6 11.8 18 13.4 16.8 14.8C16.2 15.6 16 16.2 15.8 17H8.2C8 16.2 7.8 15.6 7.2 14.8C6 13.4 4.4 11.8 4.4 9C4.4 5 7.4 1.8 12 1.8Z'), c: 'Y' },
  { t: P('M3.2 3.2L20.8 20.8'), w: 3.5, c: 'R', o: 1.05, g: 's' },
], { w: 1.4 })
