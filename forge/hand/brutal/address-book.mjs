// forge/hand/brutal/address-book.mjs: a tan book with index tabs and a contact on the cover
import { brutal, a, p, l, rr, person } from '../../styles/_brutal-hand-1.mjs'

export default function render() {
  return brutal('NPYGBF', [p(rr(15, 4.4, 6.4, 4.2, 1), 'P', 1.3), p(rr(15, 9.9, 6.4, 4.2, 1), 'Y', 1.3), p(rr(15, 15.4, 6.4, 4.2, 1), 'G', 1.3), p(rr(2.8, 2.7, 15.2, 18.6, 2), 'N'), l('M5.6 3.2V20.8', 1.2), a(...person(11.8, 16.8, 0.68, 'B', 'F', 1.25))])
}
