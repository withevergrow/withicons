// forge/hand/brutal/screen-share-off.mjs — a shared screen struck out in red
import { brutal, p, l, rr, slash } from '../../styles/_brutal-hand-1.mjs'


export default () => brutal('TK', [
  p(rr(10.4, 15.6, 3.2, 4.4, 0.2), 'K', 1.35), p(rr(7, 19, 10, 2.4, 1.1), 'K', 1.35),
  p(rr(2.4, 3.2, 19.2, 13, 1.8), 'T'),
  l('M12 13V6.6M8.8 9.6L12 6.4L15.2 9.6', 1.7),
  slash(),
])
