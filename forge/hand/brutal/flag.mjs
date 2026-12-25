// forge/hand/brutal/flag.mjs: a waving flag on a full-height pole with a knob
import { brutal, a, p, ci, rr } from '../../styles/_brutal-hand-1.mjs'

export default function render() {
  return brutal('RKY', [a(p(rr(4.2, 4, 2.6, 17.4, 1.1), 'K', 1.4)), p('M6.8 4.4C10 2.8 12.4 6.4 15.6 5.4C17.4 4.9 18.6 4.4 20.4 3.9L20.4 13.6C18.6 14.4 17.4 14.8 15.6 15C12.4 15.4 10 12 6.8 14Z', 'R'), p(ci(5.5, 3.6, 1.6), 'Y', 1.3)])
}
