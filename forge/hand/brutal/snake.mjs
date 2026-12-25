// forge/hand/brutal/snake.mjs — a coiled green snake, spotted back, flicking its tongue
import { art, ci, P, I, F } from '../../styles/_brutal-hand-5.mjs'

export default () => art(1.45, [
  P('R', [['M18 7 H20.6 L22.2 5.6 M20.6 7 L22.2 8.6', 1.75]], { w: 0.95 }),
  P('G', [['M4.6 20 H16 C20.6 20 20.6 13.2 16 13.2 H9.4 C4.8 13.2 4.6 6.6 9.4 6.4 H14', 4.2]]),
  P('G', 'M11 3.6 C15 2.4 19 3.4 19 6.6 C19 9.8 15 10.4 11 9 Z'),
  F('G', [['M9.8 6.4 H12.6', 2.75]], { free: 1 }),
  F('A', [['M6.4 20 H7.6 M10.6 20 H11.8 M14.8 20 H16 M16.6 13.2 H15.4 M12.6 13.2 H11.4 M8.8 13 L8 12.6 M6.4 9.6 L6.6 9.2', 1.3]], { free: 1 }),
  I(ci(15.8, 5.8, 0.95)),
], 'GARY')
