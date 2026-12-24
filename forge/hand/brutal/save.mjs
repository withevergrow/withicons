// forge/hand/brutal/save.mjs: a floppy disk with steel shutter and a lined label
import { brutal, a, p, l, po, rr } from '../../styles/_brutal-hand-1.mjs'

export default function render() {
  return brutal('BKW', [p(po('2.8 2.8 16.6 2.8 21.2 7.4 21.2 21.2 2.8 21.2', [1.8, 0.8, 0.8, 1.8, 1.8]), 'B'), a(p(rr(7.2, 2.8, 8, 5.6, 0.4), 'K', 1.3), l('M12.4 4.9V6.3', 1.4), p(rr(6, 12.2, 12, 9, 0.4), 'W', 1.3), l('M8.8 15.2H15.2M8.8 18.2H13', 1.2))])
}
