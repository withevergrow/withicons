// forge/hand/brutal/baggage-claim.mjs — a strapped suitcase riding the carousel belt
import { brutal, a, p, t, c, l, ci, rr } from '../../styles/_brutal-hand-1.mjs'


export default () => brutal('BYK', [
  a(t('M9.4 6.4V4.4Q9.4 3 10.8 3H13.2Q14.6 3 14.6 4.4V6.4', 'K', 1.2, 1.1),
    p(rr(4.6, 6.2, 14.8, 10.6, 2), 'B', 1.4),
    c('M7.3 6.9H9.6V17H7.3ZM14.4 6.9H16.7V17H14.4Z', 'Y'), l('M7.3 6.4V17M9.6 6.4V17M14.4 6.4V17M16.7 6.4V17', 0.95)),
  p(rr(1.8, 15.8, 20.4, 5.2, 2.6), 'K', 1.4),
  ...[5.2, 9.7, 14.3, 18.8].map(x => p(ci(x, 18.4, 1.25), 'W', 0.95)),
])
