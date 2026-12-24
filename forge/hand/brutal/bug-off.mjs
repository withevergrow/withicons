// forge/hand/brutal/bug-off.mjs: red ladybird-like bug with six legs behind the red slash
import { draw, s, t, l } from '../../styles/_brutal-hand-4.mjs'

export default () => draw([
  t('M7 11L3 8.6M6.6 14.6H2.6M7.2 18L4 20.8M17 11L21 8.6M17.4 14.6H21.4M16.8 18L20 20.8M9.8 5.6L8 3M14.2 5.6L16 3', 'K', 2.7, { w: 0.9 }),
  s('M8 8.6C8 6.2 9.6 4.8 12 4.8C14.4 4.8 16 6.2 16 8.6Z', 'K'), s('M6.8 13C6.8 9.8 8.6 8.2 12 8.2C15.4 8.2 17.2 9.8 17.2 13V15.4C17.2 18.8 15 21 12 21C9 21 6.8 18.8 6.8 15.4Z', 'R'), l('M12 8.6V20.6', 1.2),
], { c: 'RK', s: [t('M3 3L21 21', 'R', 4)] })
