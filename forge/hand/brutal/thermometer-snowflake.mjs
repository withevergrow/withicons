// forge/hand/brutal/thermometer-snowflake.mjs: cold thermometer with a low blue column, and a snowflake
import { draw, s, t, l, b, A, c, r } from '../../styles/_brutal-hand-4.mjs'

export default () => draw([
  A(t('M7.5 4.8V17.2M2.5 8.1L12.5 13.9M12.5 8.1L2.5 13.9M5.5 4.2L7.5 6L9.5 4.2M5.5 17.8L7.5 16L9.5 17.8', 'T', 3.1, { w: 0.9 })),
  s('M14 5.4A3 3 0 0 1 20 5.4V12.6A5 5 0 1 1 14 12.6Z', 'W'), b(r(15.9, 10.6, 2.2, 6, 1.1) + c(17, 16.6, 2.7), 'B'), l('M18.4 7.6H19.8M18.4 10.4H19.8', 1),
], { c: 'WBT' })
