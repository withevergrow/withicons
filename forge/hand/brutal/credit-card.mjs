// forge/hand/brutal/credit-card.mjs: a card with stripe, gold chip and number
import { brutal, p, l, c, rr } from '../../styles/_brutal-hand-1.mjs'

export default function render() {
  return brutal('BYW', [p(rr(2.4, 4.6, 19.2, 14.8, 2), 'B'), c(rr(3.15, 7.6, 17.7, 2.8, 0), 'I'), p(rr(5.4, 13, 3.8, 3.2, 0.7), 'Y', 1.1), l('M13 14.6H18.4', 1.4, 'W')])
}
