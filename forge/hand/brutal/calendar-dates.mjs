// forge/hand/brutal/calendar-dates.mjs — a wall calendar open on the 12th
import { brutal, a, p, t, l, rr } from '../../styles/_brutal-hand-1.mjs'


export default () => brutal('RWK', [
  p(rr(3.2, 4.4, 17.6, 16.8, 2.4), 'W'),
  p('M3.2 9.4V6.8Q3.2 4.4 5.6 4.4H18.4Q20.8 4.4 20.8 6.8V9.4Z', 'R'),
  t('M8 3V6.4M16 3V6.4', 'K', 1.5, 1.2),
  a(l('M7.6 13.4L9.4 12.2V18.2M13 13.8C13.2 11.4 16.8 11.6 16.7 14C16.6 15.6 14.2 16.6 13 18.2H17', 1.8)),
])
