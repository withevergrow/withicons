// forge/hand/brutal/image-plus.mjs: a landscape photo with a plus badge
import { brutal, p, l, c, ci, rr, badge } from '../../styles/_brutal-hand-1.mjs'

export default function render() {
  return brutal('TGY', [p(rr(2.8, 4, 18.4, 15.6, 2), 'T'), c('M3.55 16.4L8.2 11.4Q9.2 10.6 10.2 11.4L17.6 18.85L4.8 18.85Q3.55 18.85 3.55 17.6Z', 'G'), l('M3.6 16.2L8.2 11.4Q9.2 10.6 10.2 11.4L17.2 18.6', 1.3), p(ci(15.4, 8.6, 1.9), 'Y', 1.3), badge('plus')])
}
