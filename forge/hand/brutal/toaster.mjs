// forge/hand/brutal/toaster.mjs — a red toaster with two slices popping up
import { brutal, a, p, t, l, c, ci, rr } from '../../styles/_brutal-hand-1.mjs'


const slice = x => [
  p(`M${x} 13V6.8C${x - 1.5} 6.2 ${x - 1.2} 3 ${x + 1.4} 3H${x + 5.4}C${x + 8} 3 ${x + 8.3} 6.2 ${x + 6.8} 6.8V13Z`, 'N', 1.35),
  c(`M${x + 1.5} 13V6.4C${x + 0.9} 5.7 ${x + 1.1} 4.7 ${x + 2} 4.7H${x + 4.8}C${x + 5.7} 4.7 ${x + 5.9} 5.7 ${x + 5.3} 6.4V13Z`, 'C'),
]

export default () => brutal('RKCNY', [
  a(...slice(11.4), ...slice(4.4)),
  p(rr(4, 17.4, 3.4, 4, 0.8), 'K', 1.3), p(rr(14.6, 17.4, 3.4, 4, 0.8), 'K', 1.3),
  t('M20.4 13.4H21.6', 'K', 1.7, 1.15),
  p('M2 13.4Q2 10 5.4 10H16.6Q20 10 20 13.4V16.8Q20 18.8 18 18.8H4Q2 18.8 2 16.8Z', 'R'),
  l('M4.6 13.8Q4.6 12.4 6 12.4', 1.2, 'W'),
  l('M7.6 14.6H12', 1.3), p(ci(16, 14.6, 1.6), 'Y', 1.15),
])
