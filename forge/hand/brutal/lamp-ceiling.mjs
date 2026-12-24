// forge/hand/brutal/lamp-ceiling.mjs — a red pendant lamp, its bulb lit
import { brutal, a, p, t, l, ci, rr } from '../../styles/_brutal-hand-1.mjs'


export default () => brutal('RYK', [
  t('M12 3V8', 'K', 1.2, 1.15), p(rr(8, 1.8, 8, 2.6, 1), 'K', 1.35),
  a(p(ci(12, 15.1, 3.4), 'Y', 1.35), t('M12 20.9V22.3M6.4 18.6L5.2 20.4M17.6 18.6L18.8 20.4', 'Y', 1.3, 1.1)),
  p('M9.4 7H14.6Q15.4 7 15.8 7.8C18.6 9 20.8 11.4 21 14.4Q21 15.2 20.2 15.2H3.8Q3 15.2 3 14.4C3.2 11.4 5.4 9 8.2 7.8Q8.6 7 9.4 7Z', 'R'),
  l('M5.9 12.4C6.5 11 7.5 10.2 8.8 9.6', 1.25, 'W'),
])
