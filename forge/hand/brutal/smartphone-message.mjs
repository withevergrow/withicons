// forge/hand/brutal/smartphone-message.mjs: phone with a chat bubble popping out of its screen
import { draw, s, i, l, b, c, r } from '../../styles/_brutal-hand-4.mjs'

export default () => draw([s(r(4, 2.6, 12, 18.8, 2.6), 'B'), i(r(6, 5, 8, 12.4, 0.8), 'T', 1.15), l('M9 19.4H11', 1.2)],
  { c: 'BTP', s: [s('M12.4 3.6H19.6A2 2 0 0 1 21.6 5.6V9.4A2 2 0 0 1 19.6 11.4H15.6L11.4 14.4V11.2A2 2 0 0 1 10.4 9.4V5.6A2 2 0 0 1 12.4 3.6Z', 'P'), b(c(13.2, 7.5, 0.7) + c(16, 7.5, 0.7) + c(18.8, 7.5, 0.7))] })
