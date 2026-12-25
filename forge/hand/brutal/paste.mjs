// forge/hand/brutal/paste.mjs: a sheet of paper going onto the clipboard
import { brutal, a, p, l, c, po, rr } from '../../styles/_brutal-hand-1.mjs'

export default function render() {
  return brutal('NWKB', [p(rr(3, 4, 13.6, 15.6, 2), 'N'), a(p(po('6.4 2.7 13.2 2.7 13.2 6.4 6.4 6.4', [1.2, 1.2, 0.8, 0.8]), 'K', 1.4)), p(po('9.4 9.6 16.6 9.6 20.8 13.6 20.8 21.4 9.4 21.4', [1.2, 0.3, 0.3, 1.2, 1.2]), 'W', 1.4), c(po('16.9 10.4 20 13.4 16.9 13.4'), 'B'), l('M16.4 10V13.9H20.5', 1.15), l('M12.2 15.2H14.4M12.2 18.2H17.6', 1.3)])
}
