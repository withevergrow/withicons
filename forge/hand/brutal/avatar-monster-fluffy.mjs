// forge/hand/brutal/avatar-monster-fluffy.mjs: round pink monster with a scalloped fur edge, big googly eyes and a two-tooth grin
import { draw, s, i, b, A, c } from '../../styles/_brutal-hand-4.mjs'

export default () => {
  let fur = ''
  for (let k = 0; k <= 12; k++) { const a = (k * 30 - 90) * Math.PI / 180; fur += `${k ? 'A2.35 2.35 0 0 1 ' : 'M'}${(12 + 8 * Math.cos(a)).toFixed(2)} ${(12 + 8 * Math.sin(a)).toFixed(2)}` }
  return draw([
    s(fur + 'Z', 'P'), A(i(c(8.8, 9.9, 2.5), 'W')), A(i(c(15.2, 9.9, 2.5), 'W')), A(b(c(9.4, 10.3, 1.15) + c(14.6, 10.3, 1.15))),
    i('M7.6 14.4H16.4C16.4 17.4 14.5 19 12 19C9.5 19 7.6 17.4 7.6 14.4Z', 'V'), b('M9 14.6H11.2L10.1 16.4ZM12.8 14.6H15L13.9 16.4Z', 'W'),
  ])
}
